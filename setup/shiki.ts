import type { ShikiSetupReturn } from '@slidev/types'
import { defineShikiSetup } from '@slidev/types'

/**
 * Colours by syntax role. Both colour schemes must fill every role.
 * Hues are the prisma.io/brand Prism scales plus indigo for named symbols.
 */
interface SyntaxPalette {
  /** Must match `--slidev-code-background` in styles/code.css. */
  background: string
  /** Variables, properties, object keys, and plain text. */
  foreground: string
  comment: string
  punctuation: string
  /** Language keywords and markup tags. Also marks inserted diff lines. */
  keyword: string
  string: string
  /** Numbers, booleans, null, constants, and escapes. Also marks deleted diff lines. */
  literal: string
  /** Types, functions, decorators, and markup attributes. */
  symbol: string
  selection: string
}

const light: SyntaxPalette = {
  background: '#f5f5f5', // neutral-100
  foreground: '#262626', // neutral-900
  comment: '#646567', // neutral-600
  punctuation: '#555555', // neutral-700
  keyword: '#006772', // cyan-800
  string: '#965100', // yellow-700
  literal: '#d02344', // red-600
  symbol: '#4c51bf', // indigo
  selection: '#b3f4f9', // cyan-200
}

const dark: SyntaxPalette = {
  background: '#171717',
  foreground: '#ededed',
  comment: '#a1a1a1', // neutral-400
  punctuation: '#c2c3c7',
  keyword: '#01d7e4', // cyan-400
  string: '#f3c306', // yellow-300
  literal: '#ff7682', // red-400
  symbol: '#a3bffa', // indigo
  selection: '#00545d', // cyan-900
}

function prismaTheme(type: 'light' | 'dark', palette: SyntaxPalette) {
  const { background, foreground, comment, punctuation, keyword, string, literal, symbol } = palette

  // Colour only: Slidev does not apply font styles from dual themes.
  const rule = (foreground: string, scope: string[]) => ({
    scope,
    settings: { foreground },
  })

  return {
    name: `prisma-${type}`,
    type,
    colors: {
      'editor.background': background,
      'editor.foreground': foreground,
      'editor.selectionBackground': palette.selection,
      'editorLineNumber.foreground': comment,
      // `ansi` fences. The brand has no green or blue, so they map to cyan and indigo.
      'terminal.ansiBlack': type === 'light' ? foreground : comment,
      'terminal.ansiRed': literal,
      'terminal.ansiGreen': keyword,
      'terminal.ansiYellow': string,
      'terminal.ansiBlue': symbol,
      'terminal.ansiMagenta': symbol,
      'terminal.ansiCyan': keyword,
      'terminal.ansiWhite': punctuation,
      'terminal.ansiBrightBlack': comment,
      'terminal.ansiBrightRed': literal,
      'terminal.ansiBrightGreen': keyword,
      'terminal.ansiBrightYellow': string,
      'terminal.ansiBrightBlue': symbol,
      'terminal.ansiBrightMagenta': symbol,
      'terminal.ansiBrightCyan': keyword,
      'terminal.ansiBrightWhite': foreground,
    },
    // TextMate resolution: the most specific matching scope wins.
    tokenColors: [
      rule(foreground, [
        'variable',
        'meta.template.expression',
        'meta.embedded',
        'support.type.property-name',
        'support.variable',
        'entity.name.tag.yaml',
      ]),
      rule(comment, ['comment', 'punctuation.definition.comment']),
      rule(punctuation, [
        'punctuation',
        'meta.brace',
        'keyword.operator',
        'storage.type.function.arrow',
      ]),
      rule(keyword, [
        'keyword',
        'storage.type',
        'storage.modifier',
        'keyword.operator.new',
        'keyword.operator.expression',
        'keyword.operator.wordlike',
        'keyword.operator.logical.python',
        'variable.language',
      ]),
      rule(keyword, ['entity.name.tag']),
      rule(string, [
        'string',
        'punctuation.definition.string',
        'string.regexp',
      ]),
      rule(literal, [
        'constant',
        'support.constant',
        'variable.parameter.positional',
        'keyword.other.unit',
        'invalid',
      ]),
      rule(foreground, ['variable.other.constant']),
      rule(symbol, [
        'entity.name.function',
        'entity.name.type',
        'entity.name.class',
        'entity.name.namespace',
        'entity.other.inherited-class',
        'entity.other.attribute-name',
        'entity.name.function.decorator',
        'punctuation.decorator',
        'support.function',
        'support.class',
        'support.type',
        'variable.language.relations.prisma',
      ]),
      // Names that grammars scope as types, constants, or strings.
      rule(foreground, [
        // JSON and CSS property names.
        'support.type.property-name',
        'support.type.property-name punctuation.definition',
        // SQL `table.column` references and quoted identifiers.
        'constant.other.database-name.sql',
        'constant.other.table-name.sql',
        'string.quoted.double.sql',
        'string.quoted.double.sql punctuation.definition.string',
        // Shell flags such as `--name`.
        'constant.other.option',
        // Prisma field references and enum values, as in `fields: [authorId]`.
        'support.constant.constant.prisma',
      ]),
      rule(keyword, ['markup.inserted', 'punctuation.definition.inserted']),
      rule(literal, ['markup.deleted', 'punctuation.definition.deleted']),
      rule(symbol, ['meta.diff.range', 'meta.diff.header']),
      rule(keyword, ['markup.heading', 'markup.heading punctuation.definition']),
      rule(string, ['markup.inline.raw']),
      rule(symbol, ['markup.underline.link']),
    ],
  }
}

export default defineShikiSetup((): ShikiSetupReturn => {
  return {
    themes: {
      dark: prismaTheme('dark', dark),
      light: prismaTheme('light', light),
    },
  }
})
