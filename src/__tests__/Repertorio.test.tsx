import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Repertorio } from '@/components/Repertorio';

describe('Repertorio', () => {
  it('renders the four canonical style cards', () => {
    render(<Repertorio />);
    for (const title of ['Norteño clásico', 'Huapango', 'Popurrís', 'Sesiones en vivo']) {
      expect(screen.getByRole('heading', { level: 3, name: title })).toBeInTheDocument();
    }
  });

  it('renders the section heading and a section anchor', () => {
    const { container } = render(<Repertorio />);
    expect(
      screen.getByRole('heading', { level: 2, name: /lo que tocamos en vivo/i }),
    ).toBeInTheDocument();
    expect(container.querySelector('section#repertorio')).not.toBeNull();
  });
});
