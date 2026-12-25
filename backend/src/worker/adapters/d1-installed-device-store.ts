import type {
  DeviceWrite,
  InstalledDevice,
  InstalledDeviceStore,
  NoticeDevice,
  UntoldDevices,
} from '../../application/installed-devices';
import type { Device, NoticeRoute, Placement } from '../../domain/installed-devices';
import type { SiteRegion } from '../../domain/sites';

/*
 * Installed devices (BC56, ADR 0122). Audit events are written under the work order, so they go
 * with the order; they name the device's id and kind, never a fact about the customer.
 */

interface Row {
  id: string;
  work_order_id: string;
  device: Device;
  placement: Placement | null;
  ean: string | null;
  installed_on: string | null;
  in_service_on: string | null;
  inverter_va: number | null;
  panels_wp: number | null;
  capacity_wh: number | null;
  power_w: number | null;
  make: string | null;
  model: string | null;
  serial: string | null;
  inspected_on: string | null;
  inspection_report: string | null;
  inspector_vat: string | null;
  customer_name: string | null;
  customer_first_name: string | null;
  customer_email: string | null;
  customer_phone: string | null;
  customer_vat: string | null;
  route: NoticeRoute | null;
  sent_on: string | null;
  sent_reference: string | null;
  changed_after_sent: number;
  version: number;
  updated_by_name: string;
  updated_at: string;
}

interface NoticeRow extends Row {
  title: string;
  worksite_id: string;
  label: string;
  address: string;
  region: SiteRegion | null;
  country: string;
}

const COLUMNS = [
  'device',
  'placement',
  'ean',
  'installed_on',
  'in_service_on',
  'inverter_va',
  'panels_wp',
  'capacity_wh',
  'power_w',
  'make',
  'model',
  'serial',
  'inspected_on',
  'inspection_report',
  'inspector_vat',
  'customer_name',
  'customer_first_name',
  'customer_email',
  'customer_phone',
  'customer_vat',
  'route',
  'sent_on',
  'sent_reference',
  'changed_after_sent',
] as const;

const values = (d: DeviceWrite): (string | number | null)[] => [
  d.device,
  d.placement,
  d.ean,
  d.installedOn,
  d.inServiceOn,
  d.inverterVa,
  d.panelsWp,
  d.capacityWh,
  d.powerW,
  d.make,
  d.model,
  d.serial,
  d.inspectedOn,
  d.inspectionReport,
  d.inspectorVat,
  d.customerName,
  d.customerFirstName,
  d.customerEmail,
  d.customerPhone,
  d.customerVat,
  d.route,
  d.sentOn,
  d.sentReference,
  d.changedAfterSent ? 1 : 0,
];

const toDevice = (r: Row): InstalledDevice => ({
  id: r.id,
  workOrderId: r.work_order_id,
  device: r.device,
  placement: r.placement,
  ean: r.ean,
  installedOn: r.installed_on,
  inServiceOn: r.in_service_on,
  inverterVa: r.inverter_va,
  panelsWp: r.panels_wp,
  capacityWh: r.capacity_wh,
  powerW: r.power_w,
  make: r.make,
  model: r.model,
  serial: r.serial,
  inspectedOn: r.inspected_on,
  inspectionReport: r.inspection_report,
  inspectorVat: r.inspector_vat,
  customerName: r.customer_name,
  customerFirstName: r.customer_first_name,
  customerEmail: r.customer_email,
  customerPhone: r.customer_phone,
  customerVat: r.customer_vat,
  route: r.route,
  sentOn: r.sent_on,
  sentReference: r.sent_reference,
  changedAfterSent: r.changed_after_sent === 1,
  version: r.version,
  updatedByName: r.updated_by_name,
  updatedAt: r.updated_at,
});

const SELECT = `SELECT d.*, u.display_name AS updated_by_name FROM installed_devices d
  JOIN users u ON u.id = d.updated_by`;

export class D1InstalledDeviceStore implements InstalledDeviceStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async listForOrder(workOrderId: string): Promise<InstalledDevice[]> {
    const rows = await this.db
      .prepare(`${SELECT} WHERE d.work_order_id = ? ORDER BY d.created_at, d.id`)
      .bind(workOrderId)
      .all<Row>();
    return rows.results.map(toDevice);
  }

  async listAll(): Promise<NoticeDevice[]> {
    const rows = await this.db
      .prepare(
        `SELECT d.*, u.display_name AS updated_by_name, o.title, o.worksite_id, s.label, s.address,
           s.region, s.country
         FROM installed_devices d
         JOIN users u ON u.id = d.updated_by
         JOIN work_orders o ON o.id = d.work_order_id
         JOIN worksites s ON s.id = o.worksite_id
         ORDER BY d.installed_on IS NOT NULL, d.installed_on DESC, d.created_at, d.id LIMIT 5000`,
      )
      .all<NoticeRow>();
    return rows.results.map((r) => ({
      ...toDevice(r),
      title: r.title,
      worksiteId: r.worksite_id,
      worksiteLabel: r.label,
      address: r.address,
      region: r.region,
      country: r.country,
    }));
  }

  async untoldOn(day: string): Promise<UntoldDevices[]> {
    const rows = await this.db
      .prepare(
        `SELECT o.id AS workOrderId, o.title, o.worksite_id AS worksiteId, s.label AS worksiteLabel,
           s.region, json_group_array(DISTINCT d.device ORDER BY d.device) AS devices
         FROM installed_devices d
         JOIN work_orders o ON o.id = d.work_order_id
         JOIN worksites s ON s.id = o.worksite_id
         WHERE o.planned_on = ? AND o.state <> 'accepted' AND d.device <> 'oil-boiler'
           AND d.sent_on IS NULL AND s.country = 'BE' AND (s.region = 'brussels' OR s.region IS NULL)
         GROUP BY o.id ORDER BY o.created_at, o.id LIMIT 500`,
      )
      .bind(day)
      .all<Omit<UntoldDevices, 'devices'> & { readonly devices: string }>();
    return rows.results.map((row) => ({
      ...row,
      devices: JSON.parse(row.devices) as UntoldDevices['devices'],
    }));
  }

  async get(id: string): Promise<InstalledDevice | null> {
    const row = await this.db.prepare(`${SELECT} WHERE d.id = ?`).bind(id).first<Row>();
    return row === null ? null : toDevice(row);
  }

  /** Written only for a device at that version, so a refused change leaves no event. */
  private audit(
    action: string,
    id: string,
    version: number | null,
    actorId: string,
    at: string,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, 'work-order', work_order_id, ?5,
           json_object('deviceId', id, 'device', device, 'version', version, 'sent', sent_on IS NOT NULL)
         FROM installed_devices WHERE id = ?4 AND (?6 IS NULL OR (version = ?6 AND updated_at = ?5))`,
      )
      .bind(this.newId(), actorId, action, id, at, version);
  }

  async add(value: DeviceWrite, actorId: string, at: string): Promise<'added' | 'duplicate'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO installed_devices (id, work_order_id, ${COLUMNS.join(', ')}, version,
               updated_by, created_at, updated_at)
             VALUES (?, ?, ${COLUMNS.map(() => '?').join(', ')}, 1, ?, ?, ?)`,
          )
          .bind(value.id, value.workOrderId, ...values(value), actorId, at, at),
        this.audit('installed-device.added', value.id, null, actorId, at),
      ]);
      return 'added';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message)) return 'duplicate';
      throw error;
    }
  }

  async update(
    value: DeviceWrite,
    expectedVersion: number,
    actorId: string,
    at: string,
  ): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE installed_devices SET ${COLUMNS.map((column) => `${column} = ?`).join(', ')},
             version = version + 1, updated_by = ?, updated_at = ?
           WHERE id = ? AND version = ?`,
        )
        .bind(...values(value), actorId, at, value.id, expectedVersion),
      this.audit('installed-device.changed', value.id, expectedVersion + 1, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }

  async remove(id: string, actorId: string, at: string): Promise<boolean> {
    // The audit event is written first, while the row still exists.
    const [, result] = await this.db.batch([
      this.audit('installed-device.removed', id, null, actorId, at),
      this.db.prepare('DELETE FROM installed_devices WHERE id = ?').bind(id),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }

  async markSent(
    devices: Parameters<InstalledDeviceStore['markSent']>[0],
    sentOn: string,
    reference: string | null,
    actorId: string,
    at: string,
  ): Promise<boolean> {
    // One JSON parameter, so the length of a list never meets D1's bound-parameter limit.
    const list = JSON.stringify(devices);
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE installed_devices SET sent_on = ?2, sent_reference = ?3, changed_after_sent = 0,
             version = version + 1, updated_by = ?4, updated_at = ?5
           WHERE id IN (SELECT json_extract(value, '$.id') FROM json_each(?1))
             AND (SELECT count(*) FROM json_each(?1) j
                  JOIN installed_devices x ON x.id = json_extract(j.value, '$.id')
                    AND x.version = json_extract(j.value, '$.version'))
                 = json_array_length(?1)`,
        )
        .bind(list, sentOn, reference, actorId, at),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT lower(hex(randomblob(16))), ?2, 'installed-device.sent', 'work-order', work_order_id, ?3,
             json_object('deviceId', id, 'device', device, 'version', version, 'sent', 1)
           FROM installed_devices
           WHERE changes() > 0 AND id IN (SELECT json_extract(value, '$.id') FROM json_each(?1))`,
        )
        .bind(list, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) === devices.length;
  }
}
