import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import { describe, it, expect } from 'vitest';

describe('App Component', () => {
    it('renders the navbar', () => {
        render(
            <MemoryRouter>
                <App />
            </MemoryRouter>
        );
        expect(screen.getByText(/My Portfolio/i)).toBeInTheDocument();
    });
});
