import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TarjetaContenido from "./TarjetaContenido";
import Carrusel from "./Carrusel";

const item = { id: 7, nombre: "Dark", tipo: "serie", imagen: "https://cdn.com/dark.jpg" };

describe("TarjetaContenido", () => {
    it("se selecciona con click", async () => {
        const onSeleccionar = vi.fn();
        render(<TarjetaContenido item={item} esTop10={false} onSeleccionar={onSeleccionar} />);

        await userEvent.click(screen.getByRole("button", { name: "Ver Dark" }));

        expect(onSeleccionar).toHaveBeenCalledWith(item);
    });

    it("se puede usar con teclado (Tab + Enter)", async () => {
        const onSeleccionar = vi.fn();
        render(<TarjetaContenido item={item} esTop10={false} onSeleccionar={onSeleccionar} />);

        await userEvent.tab();
        expect(screen.getByRole("button", { name: "Ver Dark" })).toHaveFocus();
        await userEvent.keyboard("{Enter}");

        expect(onSeleccionar).toHaveBeenCalledTimes(1);
    });

    it("muestra la etiqueta Top 10 solo cuando corresponde", () => {
        const { rerender } = render(<TarjetaContenido item={item} esTop10 onSeleccionar={() => {}} />);
        expect(screen.getByText("Top 10")).toBeInTheDocument();

        rerender(<TarjetaContenido item={item} esTop10={false} onSeleccionar={() => {}} />);
        expect(screen.queryByText("Top 10")).not.toBeInTheDocument();
    });

    it("carga la imagen en diferido", () => {
        render(<TarjetaContenido item={item} esTop10={false} onSeleccionar={() => {}} />);
        expect(screen.getByAltText("Dark")).toHaveAttribute("loading", "lazy");
    });
});

describe("Carrusel", () => {
    it("muestra una tarjeta por ítem", () => {
        const items = [item, { ...item, id: 8, nombre: "Lost" }];
        render(<Carrusel id="series" titulo="Series" items={items} esTop10={() => false} onSeleccionar={() => {}} />);

        expect(screen.getByRole("heading", { name: "Series" })).toBeInTheDocument();
        expect(screen.getAllByRole("button", { name: /^Ver / })).toHaveLength(2);
    });

    it("muestra el mensaje vacío si no hay ítems", () => {
        render(
            <Carrusel id="series" titulo="Series" items={[]} mensajeVacio="No hay series disponibles."
                esTop10={() => false} onSeleccionar={() => {}} />
        );
        expect(screen.getByText("No hay series disponibles.")).toBeInTheDocument();
    });
});
