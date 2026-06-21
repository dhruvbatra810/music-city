export async function extractDominantColor(imageUrl: string): Promise<string> {
    return new Promise((resolve) => {
        const img = new Image()
        img.crossOrigin = 'anonymous'
        img.onload = () => {
            try {
                const size = 50
                const canvas = document.createElement('canvas')
                canvas.width = size
                canvas.height = size
                const ctx = canvas.getContext('2d')!
                ctx.drawImage(img, 0, 0, size, size)
                const { data } = ctx.getImageData(0, 0, size, size)

                let r = 0, g = 0, b = 0, count = 0
                for (let i = 0; i < data.length; i += 4) {
                    const pr = data[i], pg = data[i + 1], pb = data[i + 2]
                    if (pr > 220 && pg > 220 && pb > 220) continue // skip near-white
                    if (pr < 30 && pg < 30 && pb < 30) continue    // skip near-black
                    r += pr; g += pg; b += pb; count++
                }
                if (count === 0) { resolve(hashColor('')); return }
                resolve(`rgb(${Math.round(r / count)}, ${Math.round(g / count)}, ${Math.round(b / count)})`)
            } catch {
                resolve(hashColor(''))
            }
        }
        img.onerror = () => resolve(hashColor(''))
        img.src = imageUrl
    })
}

export function hashColor(str: string): string {
    let hash = 0
    for (const char of str) hash = char.charCodeAt(0) + ((hash << 5) - hash)
    const h = Math.abs(hash) % 360
    return `hsl(${h}, 45%, 45%)`
}
