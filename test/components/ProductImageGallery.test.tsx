import {render, screen} from "@testing-library/react";
import '@testing-library/jest-dom/vitest'
import {describe, expect} from "vitest";
import ProductImageGallery from "../../src/components/ProductImageGallery";


describe('ProductImageGallery', () => {
    it('should  render notting if given an empty array', () => {
        const {container} = render(<ProductImageGallery imageUrls={[]}/>);
        expect(container).toBeEmptyDOMElement();
    });

    it('should  render a list of images', () => {
        const urls = ['url1', 'url2']
        render(<ProductImageGallery imageUrls={urls}/>);

        const images = screen.getAllByRole('img')

        expect(images).toHaveLength(urls.length)

        images.forEach((image, index) => {
            expect(image).toHaveAttribute('src', urls[index])
        })
    });

})