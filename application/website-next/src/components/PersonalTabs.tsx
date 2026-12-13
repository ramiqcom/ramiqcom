'use client';

import Image from 'next/image';
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';

export type PersonalContent = {
  labels: { hobbies: string; politics: string; books: string; goals: string; whatItIs: string; closest: string; by: string; covers: string };
  hobbies: string[];
  politics: {
    name: string;
    intro: string;
    what: string[];
    goals: string[];
    parties: { name: string; where: string; note: string }[];
    partiesNote: string;
  };
  books: { title: string; author: string; year: number; coverId: number; summary: string }[];
};

const TABS = ['hobbies', 'politics', 'books'] as const;
type Tab = (typeof TABS)[number];

/** Tabs for hobbies, political view and books, with arrow-key navigation (WAI-ARIA tabs pattern). */
export default function PersonalTabs({ content }: { content: PersonalContent }) {
  const [active, setActive] = useState<Tab>('hobbies');
  const base = useId();
  const buttons = useRef<Record<Tab, HTMLButtonElement | null>>({ hobbies: null, politics: null, books: null });
  const { labels, politics } = content;

  // #hobbies, #politics or #books in the URL opens that tab, so it can be linked.
  useEffect(() => {
    function fromHash() {
      const tab = window.location.hash.slice(1) as Tab;
      if (TABS.includes(tab)) setActive(tab);
    }
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    const next = TABS[(TABS.indexOf(active) + step + TABS.length) % TABS.length];
    setActive(next);
    buttons.current[next]?.focus();
  }

  return (
    <div className='tabs'>
      <div role='tablist' className='tab-list' onKeyDown={onKeyDown}>
        {TABS.map((tab) => (
          <button
            key={tab}
            ref={(element) => {
              buttons.current[tab] = element;
            }}
            role='tab'
            id={`${base}-${tab}-tab`}
            aria-controls={`${base}-${tab}`}
            aria-selected={active === tab}
            tabIndex={active === tab ? 0 : -1}
            onClick={() => setActive(tab)}
          >
            {labels[tab]}
          </button>
        ))}
      </div>

      <div role='tabpanel' id={`${base}-hobbies`} aria-labelledby={`${base}-hobbies-tab`} hidden={active !== 'hobbies'}>
        <ul className='hobbies'>
          {content.hobbies.map((hobby) => (
            <li key={hobby}>{hobby}</li>
          ))}
        </ul>
      </div>

      <div role='tabpanel' id={`${base}-politics`} aria-labelledby={`${base}-politics-tab`} hidden={active !== 'politics'}>
        <h3>{politics.name}</h3>
        <p>{politics.intro}</p>
        <div className='politics'>
          <div>
            <h4>{labels.whatItIs}</h4>
            <ul>
              {politics.what.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4>{labels.goals}</h4>
            <ul>
              {politics.goals.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
        <h4>{labels.closest}</h4>
        <ul className='parties'>
          {politics.parties.map((party) => (
            <li key={party.name} className='card'>
              <span className='party-where'>{party.where}</span>
              <strong>{party.name}</strong>
              <span className='muted'>{party.note}</span>
            </li>
          ))}
        </ul>
        <p className='muted small'>{politics.partiesNote}</p>
      </div>

      <div role='tabpanel' id={`${base}-books`} aria-labelledby={`${base}-books-tab`} hidden={active !== 'books'}>
        <ul className='books'>
          {content.books.map((book) => (
            <li key={book.title} className='book'>
              <Image
                src={`https://covers.openlibrary.org/b/id/${book.coverId}-M.jpg`}
                alt=''
                width={120}
                height={180}
                unoptimized
              />
              <div>
                <h4>{book.title}</h4>
                <p className='muted small'>
                  {labels.by} {book.author}, {book.year}
                </p>
                <p className='small'>{book.summary}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className='muted small'>
          {labels.covers}{' '}
          <a href='https://openlibrary.org/' target='_blank' rel='noreferrer'>Open Library</a>
        </p>
      </div>
    </div>
  );
}
