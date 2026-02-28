import {User} from "../../src/entities";
import {render, screen} from "@testing-library/react";
import UserAccount from "../../src/components/UserAccount";
import '@testing-library/jest-dom/vitest'

describe('User account', () => {
    it('should render user name', () => {
        const user: User = {id: 1, name: 'Mosh'};

        render(<UserAccount user={user}/>);

        expect(screen.getByText(user.name)).toBeInTheDocument();
    })

    it('should render button if user is an admin', () => {
        const user: User = {id: 1, name: 'Mosh', isAdmin: true};

        render(<UserAccount user={user}/>);

        expect(screen.getByRole('button')).toBeInTheDocument();
        expect(screen.getByRole('button')).toHaveTextContent(/edit/i);
    });

    it('should not render button if user is not an admin', () => {
        const user: User = {id: 1, name: 'Mosh'};

        render(<UserAccount user={user}/>);

        const button = screen.queryByRole('button')

        expect(button).not.toBeInTheDocument();
    });
})
