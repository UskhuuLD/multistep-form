"use client"
import Header from "./components/Header";
import Stepone from "./components/Stepone"
import StepTwo from "./components/StepTwo";
import StepThree from "./components/StepThree";
import Input from "./components/Input"
import { useState } from "react";
export default function Home() {


  const [currentStep, setCurrentStep] = useState(0);


  const StepComponent = [Stepone, StepTwo , StepThree][currentStep]
  const HandleOnclick =() => setCurrentStep(currentStep + 1)

  return (
    <div className="flex justify-center p-40 bg-blue-100 w-full min-h-screen">
      <div className="flex flex-col justify-between bg-white w-[480px] gap-8 p-8 rounded-3xl">
        <div>
        <Header />

<StepComponent/>
</div>
      <button onClick={HandleOnclick} className="flex justify-center items-center p-2 h-11 bg-black text-white rounded-2xl">
      Continue 1/3
    </button>

      </div>
      
    </div>
  );
}