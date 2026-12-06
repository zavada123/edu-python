import type { TkItem, TkWidget } from "../core/tk-scene.ts"

/** A small tolerance for arithmetic on Canvas coordinates, in pixels. */
const close = (a: number, b: number): boolean => Math.abs(a - b) <= 0.01
type Point = { readonly x: number; readonly y: number }
type Bounds = { readonly left: number; readonly right: number; readonly top: number; readonly bottom: number }

const pointsOf = (item: TkItem): readonly Point[] => {
  const coords = item.coords
  if (coords.length % 2 !== 0 || !coords.every(Number.isFinite)) return []
  const points: Point[] = []
  for (let i = 0; i < coords.length; i += 2) {
    const x = coords[i]
    const y = coords[i + 1]
    if (x !== undefined && y !== undefined) points.push({ x, y })
  }
  return points
}
const same = (a: Point, b: Point): boolean => close(a.x, b.x) && close(a.y, b.y)
const boundsOf = (points: readonly Point[]): Bounds => ({
  left: Math.min(...points.map((p) => p.x)),
  right: Math.max(...points.map((p) => p.x)),
  top: Math.min(...points.map((p) => p.y)),
  bottom: Math.max(...points.map((p) => p.y))
})
const triangle = (item: TkItem): readonly Point[] => {
  const points = pointsOf(item)
  const first = points[0]
  const last = points.at(-1)
  const vertices = points.length === 4 && first !== undefined && last !== undefined && same(first, last) ? points.slice(0, 3) : points
  return vertices.length === 3 ? vertices : []
}
const visible = (canvas: TkWidget, type: TkItem["type"], color = ""): readonly TkItem[] =>
  canvas.items.filter((i) => !i.hidden && i.type === type && (color === "" || i.fill.toLowerCase() === color))

const inside = (b: Bounds, canvas: TkWidget): boolean =>
  b.left >= -0.01 && b.top >= -0.01 && b.right <= canvas.width + 0.01 && b.bottom <= canvas.height + 0.01
const box = (item: TkItem, canvas: TkWidget): Bounds | undefined => {
  const points = pointsOf(item)
  if (points.length !== 2) return undefined
  const b = boundsOf(points)
  return b.right - b.left > 0.01 && b.bottom - b.top > 0.01 && inside(b, canvas) ? b : undefined
}

export const hasHouse = (canvas: TkWidget): boolean => {
  if (!close(canvas.width, 400) || !close(canvas.height, 300)) return false
  return visible(canvas, "rectangle", "orange").some((rectangle) => {
    const wall = box(rectangle, canvas)
    if (wall === undefined) return false
    return visible(canvas, "polygon", "brown").some((polygon) => {
      const vertices = triangle(polygon)
      if (vertices.length !== 3) return false
      const roof = boundsOf(vertices)
      if (!inside(roof, canvas) || roof.bottom - roof.top <= 0.01 || !close(roof.bottom, wall.top) ||
        roof.left > wall.left + 0.01 || roof.right < wall.right - 0.01) return false
      const base = vertices.filter((p) => close(p.y, roof.bottom)).toSorted((a, b) => a.x - b.x)
      const left = base[0]
      const right = base[1]
      const apex = vertices.find((p) => !close(p.y, roof.bottom))
      if (base.length !== 2 || left === undefined || right === undefined || apex === undefined ||
        left.x > wall.left + 0.01 || right.x < wall.right - 0.01 || apex.x <= left.x || apex.x >= right.x) return false
      return visible(canvas, "oval", "yellow").some((oval) => {
        const sun = box(oval, canvas)
        if (sun === undefined || !close(sun.right - sun.left, sun.bottom - sun.top)) return false
        const separate = (b: Bounds): boolean => sun.right <= b.left + 0.01 || sun.left >= b.right - 0.01 ||
          sun.bottom <= b.top + 0.01 || sun.top >= b.bottom - 0.01
        return separate(wall) && separate(roof)
      })
    })
  })
}

export const hasTrees = (canvas: TkWidget, count: number): boolean => {
  const trees = visible(canvas, "polygon", "green").flatMap((item) => {
    const vertices = triangle(item)
    if (vertices.length !== 3) return []
    const b = boundsOf(vertices)
    const base = vertices.filter((p) => close(p.y, b.bottom))
    const apex = vertices.find((p) => !close(p.y, b.bottom))
    if (base.length !== 2 || apex === undefined || !close(b.bottom - b.top, 100) ||
      b.right - b.left <= 0.01 || !inside(b, canvas)) return []
    const left = base[0]
    const right = base[1]
    if (left === undefined || right === undefined || close(left.x, right.x) ||
      !close(apex.x, (left.x + right.x) / 2)) return []
    return [b]
  })
  const distinct = trees.filter((b, i) => trees.findIndex((a) =>
    close(a.left, b.left) && close(a.right, b.right) && close(a.top, b.top) && close(a.bottom, b.bottom)) === i)
  return distinct.length >= count
}

/** Accept either direction of a straight line, including collinear intermediate points. */
const coversLine = (item: TkItem, fixed: number, vertical: boolean): boolean => {
  const points = pointsOf(item)
  if (points.length < 2 || item.smooth) return false
  const axis = (p: Point): number => vertical ? p.y : p.x
  return points.every((p) => close(vertical ? p.x : p.y, fixed)) &&
    close(Math.min(...points.map(axis)), 0) && close(Math.max(...points.map(axis)), 300)
}

export const hasBoard = (canvas: TkWidget): boolean => {
  if (!close(canvas.width, 300) || !close(canvas.height, 300)) return false
  const lines = visible(canvas, "line").filter((i) => i.fill !== "" && i.width > 0 && i.dash.length === 0)
  return [100, 200].every((fixed) => lines.some((line) => coversLine(line, fixed, true)) &&
    lines.some((line) => coversLine(line, fixed, false))) &&
    lines.every((line) => [100, 200].some((fixed) => coversLine(line, fixed, true) || coversLine(line, fixed, false)))
}
