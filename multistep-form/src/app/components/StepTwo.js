import Input from "./Input";
const StepTwo =(title,type) => {
    return(
<>
<Input title="Email" type="email"/>
            <Input title="Phone number"  type="Phone"/>
            <Input title="Password" type="password" />
            <Input title="Confirm password" type="password"/>
           </>

    );
}
export default StepTwo
;