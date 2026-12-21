// true si el JWT ya venció (lee el campo exp del payload, sin verificar la firma)
export const tokenVencido = (token) => {
    if (!token) return true;
    try {
        const payload = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
        return typeof payload.exp === "number" && payload.exp * 1000 <= Date.now();
    } catch {
        return true;
    }
};
