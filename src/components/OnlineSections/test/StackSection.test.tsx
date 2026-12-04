import { render, screen, within } from '@testing-library/react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import StackSection from '../StackSection';

describe('StackSection Component', () => {
  beforeEach(() => {
    window.IntersectionObserver = vi.fn().mockImplementation(function (callback) {
      return {
        observe: vi.fn().mockImplementation(function (element) {
          // Immediately simulate entry for test environment rendering
          callback([{ isIntersecting: true, target: element }]);
        }),
        unobserve: vi.fn(),
        disconnect: vi.fn(),
      };
    });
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

    const lists = screen.getAllByRole('list');
    expect(lists.map((list) => within(list).getAllByRole('listitem').map((item) => item.textContent))).toEqual(
      expectedCards.map(([, technologies]) => technologies),
    );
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
