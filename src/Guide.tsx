import { useState } from 'react';
import { ArrowRight, BookOpen, ChevronDown, Copy, Download, Search } from 'lucide-react';
import { TRANSLATIONS, type Locale } from './i18n';
import guides from './guides.json';
import reference from './reference.json';
import { version } from '../package.json';

export const buildCommands = 'rustup toolchain install 1.98.0-x86_64-pc-windows-gnu\nnpm --prefix frontend ci\n.\\build\\build-release.ps1';
const sound = `self.onSchemaSound = (event, api) => {
  if (event === 'error') return [api.note(220, 0.14, 'triangle')];
  return [api.note(440, 0.08, 'sine')];
};`;
const proxy = `node --test server/curseforge.test.mjs
npx wrangler@4 deploy --config server/wrangler.jsonc
npx wrangler@4 secret put SCHEMA_CURSEFORGE_API_KEY --config server/wrangler.jsonc`;

export const topics = Object.keys(guides.en.articles) as (keyof typeof guides.en.articles)[];
export const guideUrl = (locale: Locale, topic = 'start') => `/docs?lang=${locale}&topic=${topic}`;

function Code({ source, locale, filename }: { source: string; locale: Locale; filename?: string }) {
  const [copied, setCopied] = useState(false);
  const t = TRANSLATIONS[locale];
  return <div className="listing">
    <div className="code-tools">
      <button className="btn-tonal" onClick={async event => {
        const code = event.currentTarget.closest('.listing')?.querySelector('code');
        try {
          await navigator.clipboard.writeText(source);
          setCopied(true);
        } catch {
          setCopied(false);
          if (code) window.getSelection()?.selectAllChildren(code);
        }
      }}>
        <Copy size={16} aria-hidden="true" />{copied ? t.dialogCopied : t.dialogCopyCommand}
      </button>
      {filename && <a className="btn-tonal" download={filename}
        href={'data:text/plain;charset=utf-8,' + encodeURIComponent(source)}>
        <Download size={16} aria-hidden="true" />{filename}
      </a>}
    </div>
    <pre tabIndex={0}><code>{source}</code></pre>
  </div>;
}

function WidgetExample({ locale }: { locale: Locale }) {
  const t = guides[locale];
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const goal = `<Widget title="${t.goal}">
  <Widget.State>
    <Var name="goal" type="string" value="" />
    <Var name="done" type="boolean" value="false" />
  </Widget.State>
  <Stack spacing="12">
    <Input label="${t.goal}" bind="goal" />
    <Switch label="${t.done}" bind="done" />
    <If condition="{done}">
      <Badge tone="success" text="${t.done} · {goal}" />
    </If>
  </Stack>
</Widget>`;
  const source = `<Widget title="${t.counter}">
  <Widget.State>
    <Var name="count" type="number" value="0" />
  </Widget.State>
  <Stack spacing="12">
    <Text variant="stat" text="{count}" />
    <Row spacing="8">
      <Button label="+${step}" variant="primary"
              action="increment" target="count" step="${step}" />
      <Button label="${t.reset}" action="reset" />
    </Row>
  </Stack>
</Widget>`;
  return <>
    <div className="widget-example">
      <div><h2>{t.counter}</h2><output aria-live="polite">{count}</output></div>
      <div>
        <label>{t.step}<input type="range" min="1" max="10" value={step}
          onChange={e => setStep(Number(e.target.value))} /></label>
        <button className="btn-primary" onClick={() => setCount(count + step)}>+{step}</button>
        <button className="btn-tonal" onClick={() => setCount(0)}>{t.reset}</button>
      </div>
    </div>
    <Code key={source} locale={locale} source={source} filename="counter.sxml" />
    <h2>{t.goalTitle}</h2>
    <p>{t.goalInfo}</p>
    <Code locale={locale} source={goal} filename="goal.sxml" />
    <h2>{t.syntax}</h2>
    <p>{t.syntaxInfo}</p>
    {reference[locale].map(entry => <details key={entry.title} className="syntax">
      <summary>{entry.title}</summary><p>{entry.summary}</p>
      {entry.items.map(item => <p key={item}><code>{item}</code></p>)}
    </details>)}
  </>;
}

export function Guide({locale, topic}: {locale: Locale; topic: typeof topics[number]}) {
  const t = guides[locale];
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const matches = topics.filter(id => {
    const extra = id === 'widgets' ? [t.goalTitle, t.goalInfo, ...reference[locale].flatMap(r => [r.title, r.summary, ...r.items])] : [];
    const content = [id, ...t.articles[id], ...extra].join(' ').toLowerCase();
    return query.trim().toLowerCase().split(/\s+/).every(word => content.includes(word));
  });
  const [title, ...steps] = t.articles[topic];
  const index = topics.indexOf(topic);
  const next = topics[index + 1];

  return <main className="container guide">
    <aside>
      <button className="topics-toggle btn-tonal" aria-expanded={open} aria-controls="topics"
        onClick={() => setOpen(!open)}><Search size={18} />{t.topics}<ChevronDown size={18} /></button>
      <nav id="topics" data-open={open} aria-label={t.topics}>
        <label className="topic-search"><Search size={18} aria-hidden="true" />
          <input type="search" aria-label={t.search} placeholder={t.search} value={query}
            onChange={e => setQuery(e.target.value)} />
        </label>
        {matches.map(id => <a key={id} href={guideUrl(locale, id)}
          aria-current={topic === id ? 'page' : undefined}>{t.articles[id][0]}</a>)}
        {!matches.length && <p role="status">{t.empty}</p>}
      </nav>
    </aside>
    <article>
      <div className="article-meta"><BookOpen size={18} aria-hidden="true" />{t.guide} · {version}
        <span>{index + 1} / {topics.length}</span></div>
      <h1 id="content" tabIndex={-1}>{title}</h1>
      <ol>{steps.map(item => <li key={item}>{item}</li>)}</ol>
      {topic === 'widgets' && <WidgetExample locale={locale} />}
      {topic === 'sounds' && <Code source={sound} locale={locale} filename="sound.js" />}
      {topic === 'build' && <Code source={buildCommands} locale={locale} />}
      {topic === 'build' && <a href="/notices.txt">Roboto · Lucide · React · SXML</a>}
      {topic === 'proxy' && <Code source={proxy} locale={locale} />}
      {next && <a className="article-next" href={guideUrl(locale, next)}>
        <span>{t.next}</span>{t.articles[next][0]}<ArrowRight size={18} aria-hidden="true" />
      </a>}
    </article>
  </main>;
}
