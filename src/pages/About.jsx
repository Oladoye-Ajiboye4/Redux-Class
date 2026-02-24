import React from "react";
import Button from "../components/Button";

const About = () => {
    const alertMeNow = () => {
        alert("I guess I'm bussy right now, try again later");
    }

    const alertMeLater = () => {
        alert("I'm not yet workig, let me rest")
    }

    const alertMeTomorrow = () => {
        alert("I will be working tomorrow, try again then")
    }


  return (
    <>
      <h1>This is about page</h1>
      <Button 
        margin='mt-5 ms-5'
        padding={"px-5 py-3"}
        backgroundColor={"bg-danger"}
        border='border-none border-radius-3'
        title={"Delete"}
        alertMe={alertMeNow}
    />

    <Button 
        margin='mt-5 ms-5'
        padding={"px-5 py-3"}
        backgroundColor={"bg-success"}
        border='border-none border-radius-3'
        title={"Sign In"}
        alertMe={alertMeLater}
    />

    <Button 
        margin='mt-5 ms-5'
        padding={"px-5 py-3"}
        backgroundColor={"bg-primary"}
        border='border-none border-radius-3'
        title={"Sign Up"}
        alertMe={alertMeTomorrow}
    />
    </>
  );
};

export default About;
