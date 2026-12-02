"""Converte o protótipo (.dc.html) em JSX: {{holes}} -> {v.x}, sc-if -> &&, sc-for -> map.
Uso: python3 tools/dc2jsx.py prototipo.dc.html > src/view.generated.jsx
"""
import re, sys

src = open(sys.argv[1], encoding='utf-8').read()
body = src[src.index('<x-dc>') + 6: src.index('</x-dc>')]
body = re.sub(r'<helmet>.*?</helmet>', '', body, flags=re.S)
body = body.replace('[SEU NOME]', '{{userName}}').replace('[seu@email.com]', '{{userEmail}}')
body = body.replace('width: 390px; height: 844px; position: relative; overflow: hidden;',
                    'width: 100%; max-width: 480px; height: 100dvh; margin: 0 auto; position: relative; overflow: hidden;', 1)

TOKEN = re.compile(r'<!--.*?-->|<(/?)([a-zA-Z][\w-]*)((?:\s+[^\s=>/]+(?:\s*=\s*(?:"[^"]*"|\'[^\']*\'))?)*)\s*(/?)>|[^<]+', re.S)
ATTR = re.compile(r'([^\s=>/]+)(?:\s*=\s*("([^"]*)"|\'([^\']*)\'))?')
VOID = {'input', 'img', 'br', 'hr', 'meta', 'link', 'path', 'circle'}
HOLE = re.compile(r'\{\{\s*(.*?)\s*\}\}')

scopes = []  # pilha de variáveis de laço visíveis

def expr(p):
    if p in ('true', 'false') or re.fullmatch(r'-?\d+(\.\d+)?', p):
        return p
    root = p.split('.')[0]
    if root == '$index' or any(root in s for s in scopes):
        return p
    return 'v.' + p

def interp(text):
    """texto com holes -> template literal"""
    parts, last = [], 0
    for m in HOLE.finditer(text):
        parts.append(text[last:m.start()].replace('`', '\\`').replace('${', '\\${'))
        parts.append('${' + expr(m.group(1)) + '}')
        last = m.end()
    parts.append(text[last:].replace('`', '\\`').replace('${', '\\${'))
    return '`' + ''.join(parts) + '`'

def value(text):
    m = HOLE.fullmatch(text.strip())
    if m:
        return '{' + expr(m.group(1)) + '}'
    if HOLE.search(text):
        return '{' + interp(text) + '}'
    return '"' + text.replace('"', '&quot;') + '"'

def camel(n):
    return re.sub(r'-([a-z])', lambda m: m.group(1).upper(), n)

def style_obj(text):
    out = []
    for decl in text.split(';'):
        if ':' not in decl:
            continue
        k, val = decl.split(':', 1)
        k, val = k.strip(), val.strip()
        key = k if k.startswith('--') else camel(k)
        key = "'" + key + "'" if key.startswith('--') else key
        if HOLE.search(val):
            m = HOLE.fullmatch(val)
            out.append('%s: %s' % (key, expr(m.group(1)) if m else interp(val)))
        else:
            out.append('%s: %s' % (key, "'" + val.replace("'", "\\'") + "'"))
    return '{{ ' + ', '.join(out) + ' }}'

ATTR_MAP = {'class': 'className', 'for': 'htmlFor', 'stroke-width': 'strokeWidth', 'stroke-linecap': 'strokeLinecap',
            'stroke-linejoin': 'strokeLinejoin', 'viewbox': 'viewBox', 'tabindex': 'tabIndex', 'readonly': 'readOnly'}

def attrs(raw):
    out = []
    for m in ATTR.finditer(raw):
        name, val = m.group(1), (m.group(3) if m.group(3) is not None else m.group(4))
        if name.startswith('hint-'):
            continue
        jname = ATTR_MAP.get(name, name)
        if not (jname.startswith('aria-') or jname.startswith('data-')) and '-' in jname:
            jname = camel(jname)
        if val is None:
            out.append(jname)
        elif name == 'style':
            out.append('style=' + style_obj(val))
        else:
            out.append(jname + '=' + value(val))
    return (' ' + ' '.join(out)) if out else ''

def get(raw, key):
    for m in ATTR.finditer(raw):
        if m.group(1) == key:
            return m.group(3) if m.group(3) is not None else m.group(4)
    return None

out = []
for m in TOKEN.finditer(body):
    tok = m.group(0)
    if tok.startswith('<!--'):
        out.append('{/*' + tok[4:-3].replace('*/', '') + '*/}')
        continue
    if not tok.startswith('<'):
        txt = tok
        txt = txt.replace('{', '&#123;').replace('}', '&#125;') if not HOLE.search(tok) else HOLE.sub(lambda h: '\x00' + h.group(1) + '\x01', tok).replace('{', '&#123;').replace('}', '&#125;')
        txt = re.sub('\x00(.*?)\x01', lambda h: '{' + expr(h.group(1).strip()) + '}', txt)
        out.append(txt)
        continue
    close, tag, raw, selfclose = m.group(1), m.group(2), m.group(3) or '', m.group(4)
    if tag == 'sc-if':
        if close:
            out.append('</>)}')
        else:
            cond = HOLE.fullmatch(get(raw, 'value').strip()).group(1)
            out.append('{(' + expr(cond) + ') && (<>')
        continue
    if tag == 'sc-for':
        if close:
            scopes.pop()
            out.append('</React.Fragment>))}')
        else:
            lst = HOLE.fullmatch(get(raw, 'list').strip()).group(1)
            var = get(raw, 'as')
            le = expr(lst)
            scopes.append({var})
            out.append('{(%s || []).map((%s, $index) => (<React.Fragment key={$index}>' % (le, var))
        continue
    if close:
        if tag in VOID:
            continue
        out.append('</%s>' % tag)
    else:
        a = attrs(raw)
        if tag in VOID or selfclose:
            out.append('<%s%s />' % (tag, a))
        else:
            out.append('<%s%s>' % (tag, a))

jsx = ''.join(out).strip()
# ganchos para a versão desktop (raiz do app e barra de navegação)
jsx = jsx.replace("<div style={{ width: '100%', maxWidth: '480px'", "<div className=\"app-root\" style={{ width: '100%', maxWidth: '480px'", 1)
# no computador o valor do lançamento é um campo de digitar (sem teclado numérico na tela)
jsx = jsx.replace("<div className=\"h\" style={{ fontSize: '40px', fontWeight: '700', color: v.sAccent }}>{v.amtStr}</div>",
  "{v.deskAmt ? (<div className=\"amt-field\" style={{ color: v.sAccent }}><span className=\"h\">R$</span><input className=\"h\" aria-label=\"Valor\" inputMode=\"numeric\" autoFocus placeholder=\"0,00\" value={v.amtInput} onChange={v.onAmtInput} onKeyDown={v.onAmtKey} style={{ color: v.sAccent }} /></div>) : (<div className=\"h\" style={{ fontSize: '40px', fontWeight: '700', color: v.sAccent }}>{v.amtStr}</div>)}", 1)
jsx = jsx.replace("<div style={{ position: 'absolute', left: '0', right: '0', bottom: '0', height: '84px'", "<div className=\"nav-bar\" style={{ position: 'absolute', left: '0', right: '0', bottom: '0', height: '84px'", 1)
print('import React from "react";\n\nexport default function View({ v }) {\n  return (\n<>' + jsx + '</>\n  );\n}')
