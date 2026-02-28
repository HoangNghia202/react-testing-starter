import {render, screen} from "@testing-library/react";
import Greet from "../../src/components/Greet.tsx";
import '@testing-library/jest-dom/vitest'

describe('Greet', () => {
    it('should render Hello with the name when provided', () => {
        render(<Greet name={'Mosh'}/>)
        const heading = screen.getByRole('heading')
        expect(heading).toBeInTheDocument()
        expect(heading).toHaveTextContent(/mosh/i)
    })

    it('should render login button when no name is provided', () => {
        render(<Greet/>)
        const button = screen.getByRole('button')
        expect(button).toBeInTheDocument()
        expect(button).toHaveTextContent(/login/i)
    });
})