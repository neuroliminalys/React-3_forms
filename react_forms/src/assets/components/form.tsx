import { useState } from "react";

export function Form() {
  type User = {
    lastname: string;
    firstname: string;
    age: number;
    address: string;
    email: string;
  };

//   VALIDATE USER OBJECT INSTANCE
  const userValidator = (user: User): { accepted: boolean; cause: string } => {
    const validation = { accepted: false, cause: "" };
    if (!user.lastname) {
      validation.cause += "You must specify your lastname \n";
    }
    if (!user.firstname) {
      validation.cause += "You must specify you firstname \n";
    }
    if (user.age < 18) {
      validation.cause += "You must be at least 18 years old \n";
    }
    if (!user.address) {
      validation.cause += "You must provide your address \n";
    }
    if (!user.email) {
      validation.cause += "You must provide a valid email \n";
    }
    if (!validation.cause) {
      validation.accepted = true;
      validation.cause = "Object has been validated";
    }
    return validation;
  };

  const [formFields, setFormFields] = useState<User>({
    lastname: "",
    firstname: "",
    age: 0,
    address: "",
    email: "",
  });

  // HANDLE CHANGES OF FIELD VALUES
  const handleChange = (field: React.ChangeEvent<HTMLInputElement>) => {
    // DESTRUCTURE HTMLInputElement type
    const { name, value } = field.target;

    // TAKE PARAM (in that case, the changed value)
    // AND SPREAD IT INTO THE USER (auto detects name and sets value)
    setFormFields((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    const validation = userValidator(formFields);
    if (validation.accepted == true) {
      alert(
        `Lastname : ${formFields.lastname} \n
          firstname : ${formFields.firstname} \n
          age : ${formFields.age} \n
          address : ${formFields.address} \n
          email: ${formFields.email}`,
      );
    } else {
      alert("Form is invalid ! See below : \n" + validation.cause);
    }
  };

  return (
    <form action={handleSubmit} method="post">
      <h2>Super cool Form</h2>
      <label htmlFor="lastname">Your lastname</label>
      <input
        type="text"
        name="lastname"
        onChange={(e) => handleChange(e)}
        value={formFields.lastname}
      />
      <label htmlFor="firstname">Your firstname</label>
      <input
        type="text"
        name="firstname"
        onChange={(e) => handleChange(e)}
        value={formFields.firstname}
      />
      <label htmlFor="age">Your age</label>
      <input
        min="18"
        type="number"
        name="age"
        onChange={(e) => handleChange(e)}
        value={formFields.age}
      />
      <label htmlFor="address">Your address</label>
      <input
        type="text"
        name="address"
        onChange={(e) => handleChange(e)}
        value={formFields.address}
      />
      <label htmlFor="email">Your email</label>
      <input
        type="email"
        name="email"
        onChange={(e) => handleChange(e)}
        value={formFields.email}
      />
      <label htmlFor="password">Your password</label>
      <input type="password" name="password" />
      <input type="submit" value="Submit" />
    </form>
  );
}
