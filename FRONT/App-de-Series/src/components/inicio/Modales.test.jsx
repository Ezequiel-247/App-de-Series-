import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ModalInfo from "./ModalInfo";

const contenido = { id: 1, nombre: "Dark", tipo: "serie", fecha_estreno: "2017-12-01", descripcion: "Viajes en el tiempo." };

describe("ModalInfo", () => {
    it("muestra los datos del contenido", () => {
        render(<ModalInfo contenido={contenido} onCerrar={() => {}} />);

        expect(screen.getByRole("dialog", { name: "Dark" })).toBeInTheDocument();
        expect(screen.getByText("2017")).toBeInTheDocument();
        expect(screen.getByText("Serie")).toBeInTheDocument();
    });

    it("se cierra con Escape y con el botón", async () => {
        const onCerrar = vi.fn();
        render(<ModalInfo contenido={contenido} onCerrar={onCerrar} />);

        await userEvent.keyboard("{Escape}");
        await userEvent.click(screen.getByRole("button", { name: "Cerrar información" }));

        expect(onCerrar).toHaveBeenCalledTimes(2);
    });

    it("un click dentro del contenido no lo cierra", async () => {
        const onCerrar = vi.fn();
        render(<ModalInfo contenido={contenido} onCerrar={onCerrar} />);

        await userEvent.click(screen.getByText("Viajes en el tiempo."));

        expect(onCerrar).not.toHaveBeenCalled();
    });
});
