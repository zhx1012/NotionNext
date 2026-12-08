// react-notion-x 7.12.1 has no table component override. Patch its pinned
// renderer for both server and client builds so header semantics exist in SSR.
// Fail on upstream changes instead of silently dropping the accessibility fix.
module.exports = function notionTableHeadersLoader(source) {
  const start = source.indexOf('case "table_row": {')
  const end = source.indexOf('case "tab": {', start)
  const cell = 'return /* @__PURE__ */ jsx("td", {'
  if (start < 0 || end < 0) {
    throw new Error('react-notion-x table renderer changed; review the header patch')
  }

  const tableRow = source.slice(start, end)
  if (
    tableRow.split(cell).length !== 2 ||
    !tableRow.includes('const isHeaderRow =') ||
    !tableRow.includes('const isHeaderColumn =')
  ) {
    throw new Error('react-notion-x table cells changed; review the header patch')
  }

  const patchedRow = tableRow.replace(
    cell,
    `return /* @__PURE__ */ jsx(isHeaderRow || isHeaderColumn ? "th" : "td", {
      scope: isHeaderRow ? "col" : isHeaderColumn ? "row" : void 0,`
  )
  return source.slice(0, start) + patchedRow + source.slice(end)
}
