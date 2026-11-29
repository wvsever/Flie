import { InjectionToken } from '@angular/core';
import { openDeviceStore, type DeviceStore } from './device-store';

/** The device store, opened once. Tests provide a MemoryDeviceStore instead. */
export const DEVICE_STORE = new InjectionToken<Promise<DeviceStore>>('DEVICE_STORE', {
  providedIn: 'root',
  factory: () => openDeviceStore(),
});
