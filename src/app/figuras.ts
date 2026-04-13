// 1. Clase Base (contrato principal)
export abstract class FiguraGeometrica {
    constructor(public nombre: string) { } // Esto crea e inicializa 'nombre' automáticamente
    abstract calcularPerimetro(): number;
}

// 2. Clase Círculo
export class Circulo extends FiguraGeometrica {
    constructor(public radio: number) {
        super("Círculo");
    }
    calcularPerimetro(): number {
        return 2 * Math.PI * this.radio;
    }
}

// 3. Clase Triángulo Escaleno (El que te daba error)
export class TrianguloEscaleno extends FiguraGeometrica {
    constructor(
        public ladoA: number,
        public ladoB: number,
        public ladoC: number
    ) {
        super("Triángulo Escaleno");
    }
    calcularPerimetro(): number {
        return this.ladoA + this.ladoB + this.ladoC;
    }
}

// 4. Clase Triángulo Equilátero (Hereda de Escaleno según UML)
export class TrianguloEquilatero extends TrianguloEscaleno {
    constructor(lado: number) {
        super(lado, lado, lado); // Pasa el mismo lado a los tres parámetros de Escaleno
        this.nombre = "Triángulo Equilátero";
    }
}