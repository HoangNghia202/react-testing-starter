import {render, screen} from "@testing-library/react";
import '@testing-library/jest-dom/vitest'
import {describe, expect} from "vitest";
import UserList from "../../src/components/UserList";


describe('UserList', () => {
    it('should render no users when list user empty', () => {
        render(<UserList users={[]}/>)

        expect(screen.getByText(/no user/i)).toBeInTheDocument()

    });

    it('should render no users when list user empty', () => {
        const users = [{
            id: 1,
            name: 'Mosh'
        }, {
            id: 2,
            name: 'John'
        }

        ]

        render(<UserList users={users}/>)

        users.forEach(user => {
            const link = screen.queryByRole('link', {name: user.name})
            expect(link).toBeInTheDocument()
            expect(link).toHaveAttribute('href', `/users/${user.id}`)
        })

    });
})