import { useForm } from 'react-hook-form';
import './App.css'
import { formSchema, type FormDataType } from './schemas/FormSchema';
import { zodResolver } from '@hookform/resolvers/zod';

function App() {

  const { register, handleSubmit, formState: { errors, isSubmitting }, reset, setError } = useForm<FormDataType>({
    resolver: zodResolver(formSchema),
    mode: "onSubmit",
    reValidateMode: "onChange"
  });

  async function onSubmit(data: FormDataType) {
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      if (data.email === "test@ex.com") {
        setError('email', {
          type: "server",
          message: "Email already registered"
        });
        return;
      }

      console.log("form submitted", data);
    } catch (error) {
      console.error("error submitting schema", error);
    }

    reset();

  }
  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label htmlFor="name">Name: </label>
          <input type="text" id='name' {...register('name')} />
          {errors.name && <p>{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="email">Email: </label>
          <input type="email" id='email' {...register('email')} />
          {errors.email && <p>{errors.email.message}</p>}
        </div>
        <div>
          <label htmlFor="password">Password: </label>
          <input type="password" id='password' {...register('password')} />
          {errors.password && <p>{errors.password.message}</p>}
        </div>
        <div>
          <label htmlFor="confirmPassword">Confirm Password: </label>
          <input type="password" id='confirmPassword' {...register('confirmPassword')} />
          {errors.confirmPassword && <p>{errors.confirmPassword.message}</p>}
        </div>


        <button disabled={isSubmitting}>{isSubmitting ? 'Submitting' : 'Submit'}</button>
      </form>
    </>
  )
}

export default App;
