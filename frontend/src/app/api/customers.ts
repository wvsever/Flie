import { Injectable, inject } from '@angular/core';
import { Api } from './api';
import type {
  Customer,
  CustomerInvitationCreated,
  CustomerInvitationPreview,
  CustomerProjectAccess,
  CustomerSessionInfo,
  CustomerVisit,
  CustomerVisitFlag,
  ProjectLink,
  ProjectLinkCreated,
  ProjectLinkView,
  StaffVisit,
  StaffVisitFlag,
  VisitAction,
  VisitWindow,
} from './models';

/**
 * Customer access (BC18, ADR 0029). Staff endpoints manage customers and visits; customer
 * endpoints sit under their own path and only answer a customer session. Client-chosen ids and
 * mutation ids make a repeated request return the same result.
 */
@Injectable({ providedIn: 'root' })
export class CustomerApi {
  private readonly api = inject(Api);

  // ---- Administrators: customers --------------------------------------------------------

  async listCustomers(): Promise<Customer[]> {
    return (await this.api.get<{ customers: Customer[] }>('/customers')).customers;
  }

  createCustomer(input: { id: string; displayName: string; email: string }): Promise<Customer> {
    return this.api.send<Customer>('POST', '/customers', input);
  }

  updateCustomer(
    id: string,
    input: { expectedVersion: number; displayName?: string; email?: string },
  ): Promise<Customer> {
    return this.api.send<Customer>('PATCH', `/customers/${encodeURIComponent(id)}`, input);
  }

  deactivateCustomer(id: string, expectedVersion: number): Promise<Customer> {
    return this.api.send<Customer>('POST', `/customers/${encodeURIComponent(id)}/deactivate`, {
      expectedVersion,
    });
  }

  /** Erases a deactivated customer; the name typed must match theirs. */
  eraseCustomer(id: string, confirmName: string): Promise<{ customerLabel: string }> {
    return this.api.send<{ customerLabel: string }>(
      'POST',
      `/customers/${encodeURIComponent(id)}/erase`,
      { confirmName },
    );
  }

  createInvitation(customerId: string): Promise<CustomerInvitationCreated> {
    return this.api.send<CustomerInvitationCreated>(
      'POST',
      `/customers/${encodeURIComponent(customerId)}/invitations`,
      {},
    );
  }

  async revokeInvitation(invitationId: string): Promise<void> {
    await this.api.send('DELETE', `/customer-invitations/${encodeURIComponent(invitationId)}`);
  }

  grantProject(
    customerId: string,
    input: { id: string; projectId: string; startsOn: string; endsOn: string | null },
  ): Promise<CustomerProjectAccess> {
    return this.api.send<CustomerProjectAccess>(
      'POST',
      `/customers/${encodeURIComponent(customerId)}/projects`,
      input,
    );
  }

  setAccessEnd(
    accessId: string,
    input: { expectedVersion: number; endsOn: string | null },
  ): Promise<CustomerProjectAccess> {
    return this.api.send<CustomerProjectAccess>(
      'PATCH',
      `/customer-project-access/${encodeURIComponent(accessId)}`,
      input,
    );
  }

  // ---- Public: invitation acceptance ----------------------------------------------------

  previewInvitation(token: string): Promise<CustomerInvitationPreview> {
    return this.api.send<CustomerInvitationPreview>('POST', '/customer-invitations/preview', {
      token,
    });
  }

  /** Starts sign-in with a provider; the server binds the identity to the invited customer. */
  async startSignIn(customerInvitationToken: string, provider: string): Promise<string> {
    const { authorizationUrl } = await this.api.send<{ authorizationUrl: string }>(
      'POST',
      '/auth/login',
      { customerInvitationToken, provider },
    );
    return authorizationUrl;
  }

  // ---- Customers --------------------------------------------------------------------------

  customerSession(): Promise<CustomerSessionInfo> {
    return this.api.get<CustomerSessionInfo>('/customer/session');
  }

  async endCustomerSession(): Promise<void> {
    await this.api.send('DELETE', '/customer/session');
  }

  async customerProjects(): Promise<{ id: string; label: string }[]> {
    return (await this.api.get<{ projects: { id: string; label: string }[] }>('/customer/projects'))
      .projects;
  }

  async customerVisits(projectId: string): Promise<CustomerVisit[]> {
    return (
      await this.api.get<{ visits: CustomerVisit[] }>(
        `/customer/projects/${encodeURIComponent(projectId)}/visits`,
      )
    ).visits;
  }

  flagVisit(visitId: string, input: { id: string; note: string }): Promise<CustomerVisitFlag> {
    return this.api.send<CustomerVisitFlag>(
      'POST',
      `/customer/visits/${encodeURIComponent(visitId)}/flags`,
      input,
    );
  }

  // ---- Read-only project links (slice 2) -------------------------------------------------

  async projectLinks(projectId: string): Promise<ProjectLink[]> {
    return (
      await this.api.get<{ links: ProjectLink[] }>(
        `/projects/${encodeURIComponent(projectId)}/links`,
      )
    ).links;
  }

  createProjectLink(
    projectId: string,
    input: { id: string; label: string; expiresOn: string },
  ): Promise<ProjectLinkCreated> {
    return this.api.send<ProjectLinkCreated>(
      'POST',
      `/projects/${encodeURIComponent(projectId)}/links`,
      input,
    );
  }

  revokeProjectLink(linkId: string): Promise<ProjectLink> {
    return this.api.send<ProjectLink>(
      'POST',
      `/project-links/${encodeURIComponent(linkId)}/revoke`,
      {},
    );
  }

  /** Public: the token travels in the body, never in a URL the server sees. */
  viewProjectLink(token: string): Promise<ProjectLinkView> {
    return this.api.send<ProjectLinkView>('POST', '/project-link/view', { token });
  }

  // ---- Staff: visits ----------------------------------------------------------------------

  async projectVisits(projectId: string): Promise<StaffVisit[]> {
    return (
      await this.api.get<{ visits: StaffVisit[] }>(
        `/projects/${encodeURIComponent(projectId)}/visits`,
      )
    ).visits;
  }

  createVisit(
    projectId: string,
    input: {
      id: string;
      worksiteId: string;
      date: string;
      window: VisitWindow;
      prepareNote: string | null;
      state: 'planned' | 'confirmed';
    },
  ): Promise<StaffVisit> {
    return this.api.send<StaffVisit>(
      'POST',
      `/projects/${encodeURIComponent(projectId)}/visits`,
      input,
    );
  }

  visitAction(
    visitId: string,
    input: { mutationId: string; expectedVersion: number; action: VisitAction },
  ): Promise<StaffVisit> {
    return this.api.send<StaffVisit>(
      'POST',
      `/visits/${encodeURIComponent(visitId)}/actions`,
      input,
    );
  }

  resolveFlag(flagId: string, mutationId: string): Promise<StaffVisitFlag> {
    return this.api.send<StaffVisitFlag>(
      'POST',
      `/visit-flags/${encodeURIComponent(flagId)}/resolve`,
      { mutationId },
    );
  }
}
