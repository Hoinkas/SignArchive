import type { ISign, ISignAttached, ISignDetailed, ISignSimple } from '@src/models/sign.model'
import { apiDelete, apiGet, apiPatch, apiPost } from './client'

export const signApi = {
  list: (): Promise<ISignSimple[]> =>
    apiGet<ISignSimple[]>(`/signs`).then(r => r.data),
  details: (signNumber: string): Promise<ISignDetailed> =>
    apiGet<ISignDetailed>(`/signs/${signNumber}`).then(r => r.data),
  create: (data: ISign): Promise<ISignAttached> =>
    apiPost<ISign, ISignAttached>('/signs', data).then((r) => r.data),
  update: (signId: string, data: Partial<ISign>): Promise<void> =>
    apiPatch<Partial<ISign>>(`/signs/${signId}`, data).then(() => undefined),
  delete: (signId: string): Promise<void> =>
    apiDelete(`/signs/${signId}`).then(() => undefined)
}