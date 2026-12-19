from typing import Literal

from pydantic import BaseModel, Field, model_validator


# clase para las variables de decision adquiridas
class VariableInput(BaseModel):
    name: str = Field(
        ..., min_length=1, description="Nombre del producto, servicio o actividad"
    )
    coefficient: float = Field(..., description="Ganancia unitaria o costo unitario")
    unit: str | None = Field(
        default="unidades", description="Ej: horas, kg, lotes, servicios"
    )


# clase para las restricciones propuestas en el problema
class ConstraintInput(BaseModel):
    name: str = Field(
        ..., min_length=1, description="Nombre del recurso o limite operativo"
    )
    coefficients: list[float] = Field(
        ..., min_length=1, description="Consumo por cada variable en orden"
    )
    operator: Literal["<=", ">=", "="]
    rhs: float = Field(..., description="Cantidad disponible o meta requerida")
    unit: str | None = Field(
        default="unidades", description="Ej: horas, dolares, metros"
    )


class OptimizationProblem(BaseModel):
    objective: Literal["max", "min"]

    variables: list[VariableInput] = Field(..., min_length=1)
    constraints: list[ConstraintInput] = Field(..., min_length=1)

    @model_validator(mode="after")
    def validate_dimensions(self):
        nums_var = len(self.variables)
        for i, constraint in enumerate(self.constraints):
            if len(constraint.coefficients) != nums_var:
                raise ValueError(
                    f"La restricción '{constraint.name}' (fila {i + 1}) tiene {len(constraint.coefficients)} coeficientes, pero definiste {nums_var} variables."
                )
        return self
