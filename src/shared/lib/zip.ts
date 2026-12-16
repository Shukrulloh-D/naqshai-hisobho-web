// ZIP-архив без сторонних библиотек: сжатие — встроенный CompressionStream (браузер и Node 18+).

export interface ZipFile {
  name: string
  data: Uint8Array<ArrayBuffer>
}

export async function createZip(files: ZipFile[]): Promise<Blob> {
  const encoder = new TextEncoder()
  const parts: Uint8Array<ArrayBuffer>[] = []
  const directory: Uint8Array<ArrayBuffer>[] = []
  let offset = 0

  for (const file of files) {
    const name = encoder.encode(file.name)
    const compressed = await deflateRaw(file.data)
    const crc = crc32(file.data)

    const local = new DataView(new ArrayBuffer(30))
    local.setUint32(0, 0x04034b50, true)
    writeCommon(local, 4, crc, compressed.length, file.data.length, name.length)
    parts.push(new Uint8Array(local.buffer), name, compressed)

    const central = new DataView(new ArrayBuffer(46))
    central.setUint32(0, 0x02014b50, true)
    central.setUint16(4, 20, true) // версия, которой создан архив
    writeCommon(central, 6, crc, compressed.length, file.data.length, name.length)
    central.setUint32(42, offset, true)
    directory.push(new Uint8Array(central.buffer), name)

    offset += 30 + name.length + compressed.length
  }

  const directorySize = directory.reduce((sum, part) => sum + part.length, 0)
  const end = new DataView(new ArrayBuffer(22))
  end.setUint32(0, 0x06054b50, true)
  end.setUint16(8, files.length, true)
  end.setUint16(10, files.length, true)
  end.setUint32(12, directorySize, true)
  end.setUint32(16, offset, true)

  return new Blob([...parts, ...directory, new Uint8Array(end.buffer)], { type: 'application/zip' })
}

// Поля, одинаковые в локальном заголовке файла и в каталоге архива.
function writeCommon(view: DataView, at: number, crc: number, compressed: number, size: number, nameLength: number) {
  view.setUint16(at, 20, true) // нужна версия 2.0
  view.setUint16(at + 2, 0x0800, true) // имена в UTF-8
  view.setUint16(at + 4, 8, true) // deflate
  view.setUint16(at + 6, 0, true) // время
  view.setUint16(at + 8, 0x21, true) // дата: 1980-01-01
  view.setUint32(at + 10, crc, true)
  view.setUint32(at + 14, compressed, true)
  view.setUint32(at + 18, size, true)
  view.setUint16(at + 22, nameLength, true)
}

async function deflateRaw(data: Uint8Array<ArrayBuffer>): Promise<Uint8Array<ArrayBuffer>> {
  const stream = new Blob([data]).stream().pipeThrough(new CompressionStream('deflate-raw'))
  return new Uint8Array(await new Response(stream).arrayBuffer())
}

const CRC_TABLE = Uint32Array.from({ length: 256 }, (_, n) => {
  let c = n
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  return c
})

export function crc32(data: Uint8Array): number {
  let crc = 0xffffffff
  for (const byte of data) crc = CRC_TABLE[(crc ^ byte) & 0xff]! ^ (crc >>> 8)
  return (crc ^ 0xffffffff) >>> 0
}
