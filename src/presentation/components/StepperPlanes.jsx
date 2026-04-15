import { FiCheck } from "react-icons/fi";

export function StepperPlanes({ currentStep, setStep }) {

  const steps = [
    { id: 1, label: "Producto" },
    { id: 2, label: "Beneficios" },
    { id: 3, label: "Atributos" },
    { id: 4, label: "Espera" },
  ];

  return (
    <div className="stepper_container">

      <div className="stepper_steps">

        {steps.map((step, index) => {

          const isActive = step.id === currentStep;
          const isCompleted = step.id < currentStep;

          return (
            <div
              key={step.id}
              className="stepper_item"
              onClick={() => setStep(step.id)}
            >

              <div className={`stepper_circle 
                ${isActive ? "active" : ""} 
                ${isCompleted ? "completed" : ""}`}
              >
                {isCompleted ? <FiCheck /> : step.id}
              </div>

              <span className="stepper_label">{step.label}</span>

              {index !== steps.length - 1 && (
                <div className={`stepper_connector 
                  ${isCompleted ? "completed" : ""}`}
                ></div>
              )}

            </div>
          );
        })}

      </div>

    </div>
  );
}