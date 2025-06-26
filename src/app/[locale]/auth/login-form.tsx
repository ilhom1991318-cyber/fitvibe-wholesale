"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Phone, Lock } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import api from "@/lib/api/axios";
import { get } from "lodash";
import { User } from "@/types/user";

type LoginFormValues = {
  phone: string;
  password: string;
};

export default function LoginForm({
  onSuccess,
}: {
  onSuccess: (user: User) => void;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const form = useForm<LoginFormValues>({
    defaultValues: {
      phone: "",
      password: "",
    },
  });

  async function onSubmit(values: LoginFormValues) {
    setError(null);
    setLoading(true);
    try {
      const res = await api.post<User>("/profile/auth/sign-in", {
        phone: values.phone,
        password: values.password,
      });
      localStorage.setItem("token", res.data.token);
      onSuccess(res.data);
    } catch (e: unknown) {
      setError(get(e, "response.data.message") || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-gray-600 font-normal">
                Phone number
              </FormLabel>
              <FormControl>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    {...field}
                    id="login-phone"
                    type="tel"
                    placeholder="+99899 123 4455"
                    className="border-gray-200 focus:border-gray-300 focus:ring-0 h-12 pl-10"
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-gray-600 font-normal">
                Password
              </FormLabel>
              <FormControl>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    {...field}
                    id="login-password"
                    type="password"
                    placeholder="Enter your password"
                    className="border-gray-200 focus:border-gray-300 focus:ring-0 h-12 pl-10"
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {error && <div className="text-red-500 text-sm">{error}</div>}

        <div className="flex gap-4 pt-4">
          <Button
            variant="outline"
            className="flex-1 h-12 rounded-full border-gray-300 font-medium text-base text-[#141721] hover:bg-gray-50"
            type="button"
            onClick={() => form.reset()}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            className="flex-1 h-12 rounded-[27px] bg-[#FF385C] hover:bg-red-600 font-medium text-base text-white"
            type="submit"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
