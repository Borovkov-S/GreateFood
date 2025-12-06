import { Step } from "@/src/shared/types/step.interface";

interface StepsBlockProps {
  steps: Step[]; // Указываем, что пропс steps - это массив Step
}

function StepsBlock({ steps }: StepsBlockProps) {
  return (
    <div className='bg-gray-300 py-7 rounded-4xl'>
      <h2 className='text-center text-2xl font-semibold'>Приступим!</h2>
      <ul className="max-w-3xl mt-10 mx-auto">
        {steps.map(({ step, instruction }) => {
          return (
            <li key={step} className='mb-5 bg-gray-200 p-5 rounded-3xl'>
              <h3 className='text-xl font-semibold mb-2'>
                Шаг {step} из {steps.length}
              </h3>
              <p className='ml-5'>{instruction}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default StepsBlock;
