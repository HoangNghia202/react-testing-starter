import {render, screen} from "@testing-library/react";
import '@testing-library/jest-dom/vitest'
import {describe, expect} from "vitest";
import TermsAndConditions from "../../src/components/TermsAndConditions";
import userEvent from '@testing-library/user-event'

describe('TermsAndConditions', () => {
    const renderComponent = () => {
        const {container} = render(<TermsAndConditions/>)
        return {
            heading: screen.getByRole('heading'),
            checkbox: screen.getByRole('checkbox'),
            button: screen.getByRole('button'),
            container
        }
    }


    it('should  render with correct text and initial state', () => {
        const {heading, checkbox, button} = renderComponent()
        expect(heading).toBeInTheDocument()
        expect(heading).toHaveTextContent(/terms & conditions/i)

        expect(checkbox).toBeInTheDocument()
        expect(checkbox).not.toBeChecked()

        expect(button).toBeInTheDocument()
        expect(button).toBeDisabled()
        expect(button).toHaveTextContent(/submit/i)
    });


    it('should  ebable the button when the checkbox is checked', async () => {
        const {checkbox, button} = renderComponent()

        const user = userEvent.setup()

        await user.click(checkbox)

        expect(checkbox).toBeChecked()
        expect(button).toBeEnabled()
    });
})