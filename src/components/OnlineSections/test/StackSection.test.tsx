import { act, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import StackSection from '../StackSection';

describe('StackSection Component', () => {
  const intersections = new Map<Element, (isIntersecting: boolean) => void>();

  beforeEach(() => {
    vi.stubGlobal('IntersectionObserver', vi.fn(function (
      callback: (entries: Pick<IntersectionObserverEntry, 'isIntersecting' | 'target'>[]) => void,
    ) {
      return {
        observe: (target: Element) => {
          intersections.set(target, (isIntersecting) => callback([{ isIntersecting, target }]));
        },
        unobserve: (target: Element) => intersections.delete(target),
      };
    }));
  });

  afterEach(() => {
    intersections.clear();
    vi.unstubAllGlobals();
  });

  it('renders section header tag and operational status indicator', () => {
    render(<StackSection />);

    expect(screen.getByText(/01 - STACK >/i)).toBeInTheDocument();
    expect(screen.getByText(/All Systems Operational/i)).toBeInTheDocument();
  });

  it('renders the stack without category filters', () => {
    render(<StackSection />);

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('renders the eight cards in order with their technology lists', () => {
    render(<StackSection />);

    const expectedCards = [
      ['FRONTEND', ['React', 'TypeScript', 'JavaScript', 'HTML & CSS', 'Tailwind CSS']],
      ['BACKEND & APIS', ['PHP', 'Laravel', 'Node.js', 'Express.js', 'REST APIs', 'MVC']],
      ['DATABASES', ['MySQL', 'PostgreSQL', 'SQLite', 'MongoDB']],
      ['TESTING & QUALITY', ['Vitest', 'Pest', 'PHPUnit', 'Playwright', 'ESLint']],
      ['DEVOPS & TOOLING', ['Git', 'GitHub', 'Docker', 'CI/CD', 'Render', 'Azure (Fundamentals)']],
      ['DESIGN & UX', ['Figma', 'Adobe Creative Cloud', 'Design Systems', 'Prototyping']],
      ['AI-Assisted Development', ['OpenAI Codex', 'Claude', 'Cursor', 'LLM Integration']],
      ['Also Exploring', ['Go', 'Java', 'Python']],
    ] as const;

    const headings = screen.getAllByRole('heading', { level: 3 });
    expect(headings.map((heading) => heading.textContent)).toEqual(
      expectedCards.map(([title]) => title),
    );

    expect(screen.getAllByRole('list')).toHaveLength(expectedCards.length);
    for (const [title, technologies] of expectedCards) {
      const list = screen.getByRole('list', { name: title });
      expect(within(list).getAllByRole('listitem').map((item) => item.textContent)).toEqual(technologies);
    }
  });

  it('keeps the approved mobile chips in their labelled groups', () => {
    render(<StackSection />);

    const expectedMobileChips = [
      ['React', 'TypeScript', 'Tailwind CSS'],
      ['PHP', 'Laravel', 'Node.js', 'REST APIs'],
      ['MySQL', 'PostgreSQL', 'SQLite'],
      ['Vitest', 'Pest', 'PHPUnit'],
      ['Git', 'GitHub', 'Docker', 'CI/CD'],
      ['Figma', 'Adobe Creative Cloud'],
      ['OpenAI Codex', 'Claude', 'Cursor'],
      ['Go', 'Java', 'Python'],
    ];

    const lists = screen.getAllByRole('list');
    const mobileChips = lists.map((list) =>
      within(list).getAllByRole('listitem').filter((chip) => {
        // JSDOM does not apply the viewport-specific Tailwind rules.
        if (!chip.classList.contains('hidden')) return true;
        expect(chip).toHaveClass('md:inline-flex');
        return false;
      }).map((chip) => chip.textContent),
    );

    expect(mobileChips).toEqual(expectedMobileChips);
    for (const heading of screen.getAllByRole('heading', { level: 3 })) {
      expect(heading).toHaveClass('max-md:sr-only');
    }
  });

  it('staggers the chip reveal and resets it when a card leaves view', () => {
    render(<StackSection />);

    const list = screen.getByRole('list', { name: 'FRONTEND' });
    const card = list.closest('[data-in-view]')!;
    const setIntersection = intersections.get(card)!;
    const [react, typescript] = within(list).getAllByRole('listitem');

    expect(react.style.animationDelay).toBe('0ms');
    expect(typescript.style.animationDelay).toBe('45ms');
    expect(card).toHaveAttribute('data-in-view', 'false');

    for (const isIntersecting of [true, false, true]) {
      act(() => setIntersection(isIntersecting));
      expect(card).toHaveAttribute('data-in-view', String(isIntersecting));
    }
  });

  it('renders a glowing teal dot before the section title number', () => {
    render(<StackSection />);
    const titleElement = screen.getByText(/01 - STACK/i);
    const dot = titleElement.querySelector('.relative.flex');
    expect(dot).toBeInTheDocument();
    expect(dot?.querySelector('.animate-ping')).toHaveClass('bg-brand-cyan/70');
    expect(dot?.querySelector('.relative.inline-flex')).toHaveClass('bg-brand-cyan');
  });
});
