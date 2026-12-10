import { render, screen } from "@testing-library/react";
import Home from "./page";

describe("Home page", () => {
  it("renders", () => {
    render(<Home />);
    expect(screen.getAllByRole("link").length).toBeGreaterThan(0);
  });
});
