import {render, screen} from "@testing-library/react";
import '@testing-library/jest-dom/vitest'
import {describe, expect} from "vitest";
import TermsAndConditions from "../../src/components/TermsAndConditions";
import userEvent from '@testing-library/user-event'

describe('TermsAndConditions', () => {
    it('should  render with correct text and initial state', () => {
        render(<TermsAndConditions/>)
        const heading = screen.getByRole('heading')
        expect(heading).toBeInTheDocument()
        expect(heading).toHaveTextContent(/terms & conditions/i)

        const checkbox = screen.getByRole('checkbox')
        expect(checkbox).toBeInTheDocument()
        expect(checkbox).not.toBeChecked()

        const button = screen.getByRole('button')
        expect(button).toBeInTheDocument()
        expect(button).toBeDisabled()
        expect(button).toHaveTextContent(/submit/i)
    });


    it('should  ebable the button when the checkbox is checked', async () => {
        render(<TermsAndConditions/>)

        const user = userEvent.setup()

        const checkBox = screen.getByRole('checkbox')

        const button = screen.getByRole('button')

        await user.click(checkBox)

        expect(checkBox).toBeChecked()
        expect(button).toBeEnabled()
    });
})