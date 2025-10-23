import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Product } from "../types";
import { Products } from "../Products";

// Shallow rendering the child component to simplify tests.
// TODO: make sure that `Product` component is 100% tested as well.
vi.mock("./Product", () => ({
  Product: ({ product }: { product: Product }) => (
    <div data-testid={`product-${product.id}`}>{product.name}</div>
  ),
}));

const mockUseProducts = vi.fn();
vi.mock("../hooks", () => ({
  useProducts: () => mockUseProducts(),
}));

describe("Products", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should render products", () => {
    const mockProducts: Product[] = [
      {
        id: 1,
        name: "Product 1",
        reviews: [
          {
            reviewer: "John Doe",
            rating: 5,
            comment: "Great product!",
          },
        ],
      },
      {
        id: 2,
        name: "Product 2",
        reviews: [],
      },
    ];

    mockUseProducts.mockReturnValue({
      data: mockProducts,
      isLoading: false,
      error: null,
    });

    render(
      <QueryClientWrapper>
        <Products />
      </QueryClientWrapper>
    );

    expect(screen.getByText("Products")).toBeInTheDocument();
    expect(screen.getByTestId("product-1")).toBeInTheDocument();
    expect(screen.getByTestId("product-2")).toBeInTheDocument();
    expect(screen.getByText("Product 1")).toBeInTheDocument();
    expect(screen.getByText("Product 2")).toBeInTheDocument();
    expect(screen.queryByText("Loading...")).not.toBeInTheDocument();
    expect(screen.queryByText(/Error:/)).not.toBeInTheDocument();
  });

  it("should show loading state", () => {
    mockUseProducts.mockReturnValue({
      data: undefined,
      isLoading: true,
      error: null,
    });

    render(
      <QueryClientWrapper>
        <Products />
      </QueryClientWrapper>
    );

    expect(screen.getByText("Loading...")).toBeInTheDocument();
    expect(screen.queryByText("Products")).not.toBeInTheDocument();
    expect(screen.queryByTestId(/product-/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Error:/)).not.toBeInTheDocument();
  });

  it("should show error", () => {
    const mockError = new Error("Failed to fetch products");

    mockUseProducts.mockReturnValue({
      data: undefined,
      isLoading: false,
      error: mockError,
    });

    render(
      <QueryClientWrapper>
        <Products />
      </QueryClientWrapper>
    );

    expect(
      screen.getByText("Error: Failed to fetch products")
    ).toBeInTheDocument();
    expect(screen.queryByText("Products")).not.toBeInTheDocument();

    expect(screen.queryByTestId(/product-/)).not.toBeInTheDocument();
    expect(screen.queryByText("Loading...")).not.toBeInTheDocument();
  });

  it('should show "No products found"', () => {
    mockUseProducts.mockReturnValue({
      data: [],
      isLoading: false,
      error: null,
    });

    render(
      <QueryClientWrapper>
        <Products />
      </QueryClientWrapper>
    );

    expect(screen.getByText("Products")).toBeInTheDocument();
    expect(screen.getByText("No products found")).toBeInTheDocument();
    expect(screen.queryByTestId(/product-/)).not.toBeInTheDocument();
    expect(screen.queryByText("Loading...")).not.toBeInTheDocument();
    expect(screen.queryByText(/Error:/)).not.toBeInTheDocument();
  });
});

const QueryClientWrapper = ({ children }: { children: React.ReactNode }) => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};
