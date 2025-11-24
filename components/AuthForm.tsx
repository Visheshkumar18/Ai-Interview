"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import {Form} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"
import Link from "next/link"
import FormField from "./FormField"
import { useRouter } from "next/navigation"

const authFormSchema = (type:FormType) => {
  return z.object({
    name: type === "sign-up" ? z.string().min(3) : z.string().optional(),
    email: z
  .string()
  .toLowerCase()
  .pipe(z.email({ message: "Invalid email" })),

    password: z.string().min(3),
  })
}



export default function AuthForm({ type }: { type: FormType}) {
  const formSchema=authFormSchema(type);
  //  Hooks MUST be here (inside component)
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email:"",
      password:""
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    const router =useRouter();
    try{
      if(type==='sign-up'){
        toast.success('Account created successfully');
        router.push('/sign-in')
        console.log("sign-up",values);
      }
      else{
        toast.success("Sign in successfully");
        router.push('/')
        console.log("sign-in",values);
      }

    }catch(err){
      console.log(err);
      toast.error(`There was an error:${err}`)
    }
  }
const isSignIn=type==="sign-in";
  return (
    <div className="card-border lg:min-w-[566px]">
      <div className="flex flex-col gap-6 card py-14 px-10">
        <div className="flex flex-row gap-2 justify-center">
          <Image src="/logo.svg" alt="logo" height={32} width={32}/>
          <h2 className="text-primary-100">PrepWise</h2>
          
        </div>
        <h3>Practice job interview with AI</h3>
     
    <Form  {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="w-full space-y-6 mt-4 form">
      {!isSignIn&&<FormField 
      control={form.control} 
      name="name" 
      label="Name" 
      placeholder="Your name"
      />}
      <FormField control={form.control} 
      name="email" 
      label="Email" 
      placeholder="Your Email" type="email"/>
      <FormField control={form.control} 
      name="password" 
      label="Password" 
      placeholder="Password" type="password"/>
        <Button className="btn" type="submit">{isSignIn?"Sign In":"Create an Account"}</Button>
      </form>
      
    </Form>
    <p className="text-center">{isSignIn?"No account yet?":"Have an account already?"}
      <Link className="font-bold text-user-primary ml-1"  href={!isSignIn?'/sign-in':'sign-up'}>
      {!isSignIn?"sign-in":"sign-up"}
      </Link>
    </p>
    </div>
     </div>
  )
}
