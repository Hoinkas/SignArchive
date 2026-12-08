import { nanoid } from 'nanoid'
import { getDb } from '../db/client'
import {
  ISign,
  ISignAttached,
  ISignDetailed,
  ISignSimple,
  signTemplate,
} from '../models/sign.model'
import { findMeaningsDetailedBySignId } from './meaning.service'
import { findMediaBySignId } from './media.service'
import { listRegionsNamesBySignId } from './region.service'
import { getStartEndYearBySignId } from './source.service'
import { listWordsNamesBySignId } from './word.service'
import { fillMissingValues } from '../utils/fillMissingValues'
import { buildUpdateQuery } from '../utils/buildUpdateQuery'

// FIND
function findSignByNumber(signNumber: string): ISignAttached {
  return getDb().prepare('SELECT * FROM sign WHERE uniqueNumber = ?').get(signNumber) as ISignAttached
}

function listAllSigns(): ISignAttached[] {
  return getDb().prepare('SELECT * FROM sign ORDER BY uniqueNumber DESC').all() as ISignAttached[]
}

 //TODO - when last sign will be deleted it's uniqueNumber will be free to use but should be blocked
function findLastUniqueNumber(): string | undefined {
  const row = getDb().prepare('SELECT MAX(uniqueNumber) AS uniqueNumber FROM sign').get() as Record<string, string | undefined>
  return row.uniqueNumber
}

// MAP SIMPLE
function buildSignSimple(sign: ISignAttached): ISignSimple | undefined {
  const media = findMediaBySignId(sign.id)
  const regions = listRegionsNamesBySignId(sign.id)
  const years = getStartEndYearBySignId(sign.id)
  const words = listWordsNamesBySignId(sign.id)
  const uniqueNumber = String(sign.uniqueNumber)

  return { ...sign, regions, years, words, media, uniqueNumber }
}

// MAP DETAILED
export function getSignDetails(signNumber: string): ISignDetailed {
  const result = getDb().transaction(() => {
    const sign = findSignByNumber(signNumber)
    const meanings = findMeaningsDetailedBySignId(sign.id)
    const media = findMediaBySignId(sign.id)
        
    return {...sign, meanings, media}
  })

  return result()
}

// LIST MAPPED SIMPLE
export function listAllSignsSimple(): ISignSimple[] {
  const result = getDb().transaction(() => {
    return listAllSigns().flatMap((s) => {
      const simple = buildSignSimple(s)
      return simple ? [simple] : []
    })
  })
  
  return result()
}

// CREATE
export function createSign(data: ISign): ISignAttached {
  const lastUsedUniqueNumber = findLastUniqueNumber()
  const lastLeftUniqueNumber = lastUsedUniqueNumber ? parseInt(lastUsedUniqueNumber) + 1 : 1
  const sign: ISignAttached = {
    ...data,
    id: nanoid(),
    uniqueNumber: String(lastLeftUniqueNumber),
  }

  getDb()
    .prepare(
      'INSERT INTO sign (id, uniqueNumber, notes) VALUES (@id, @uniqueNumber, @notes)'
    )
    .run(fillMissingValues<ISign>(sign, signTemplate)) //TODO where is the checker if user prrovided every necessary value

  return sign
}

// UPDATE
export function updateSign(signId: string, data: Partial<ISign>): void {
  console.log(signId, data)
  buildUpdateQuery('sign', signId, data as Record<string, unknown>)
}

// DELETE
export function deleteSign(signId: string): void {
  console.log(signId)
  getDb().prepare('DELETE FROM sign WHERE id = ?').run(signId)
}
