// "use client";

// import { useState } from "react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Card, CardContent, CardHeader } from "@/components/ui/card";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Lock, Phone } from "lucide-react";

// export default function AuthorizationPage() {
//   const [activeTab, setActiveTab] = useState("register");

//   return (
//     <div
//       className="min-h-[calc(100vh-200px)] flex items-center justify-center p-4"
//       style={{
//         backgroundImage: "url('/images/auth-bg.png')",
//         backgroundSize: "contain",
//         backgroundPosition: "top",
//         backgroundRepeat: "no-repeat",
//       }}
//     >
//       <Card className="max-w-full w-[490px] p-7.5 bg-white shadow-xl rounded-[20px] gap-7.5">
//         <CardHeader className="text-center p-0">
//           <h1 className="text-2xl font-semibold text-gray-900">
//             Authorization
//           </h1>
//         </CardHeader>
//         <CardContent className="p-0">
//           <Tabs
//             value={activeTab}
//             onValueChange={setActiveTab}
//             className="w-full"
//           >
//             <TabsList className="grid w-full grid-cols-2 mb-7.5 bg-[#F7F8F7] p-2.5 h-auto rounded-[12px]">
//               <TabsTrigger
//                 value="login"
//                 className="data-[state=active]:bg-white font-semibold text-[21px] text-[#000000] data-[state=active]:text-[#FF385C] data-[state=active]:shadow-none border-b-2 border-transparent rounded-[10px] pb-2 cursor-pointer"
//               >
//                 Login
//               </TabsTrigger>
//               <TabsTrigger
//                 value="register"
//                 className="data-[state=active]:bg-white font-semibold text-[21px] text-[#000000] data-[state=active]:text-[#FF385C] data-[state=active]:shadow-none border-b-2 border-transparent rounded-[10px] pb-2 cursor-pointer"
//               >
//                 Register
//               </TabsTrigger>
//             </TabsList>

//             <TabsContent value="login" className="space-y-6">
//               <div className="space-y-2">
//                 <Label
//                   htmlFor="login-username"
//                   className="text-gray-600 font-normal"
//                 >
//                   Login
//                 </Label>
//                 <Input
//                   id="login-username"
//                   placeholder="Username"
//                   className="border-gray-200 focus:border-gray-300 focus:ring-0 h-12"
//                 />
//               </div>

//               <div className="space-y-2">
//                 <Label
//                   htmlFor="login-password"
//                   className="text-gray-600 font-normal"
//                 >
//                   Password
//                 </Label>
//                 <div className="relative">
//                   <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
//                   <Input
//                     id="login-password"
//                     type="password"
//                     placeholder="Enter your password"
//                     className="border-gray-200 focus:border-gray-300 focus:ring-0 h-12 pl-10"
//                   />
//                 </div>
//               </div>

//               <div className="flex gap-4 pt-4">
//                 <Button
//                   variant="outline"
//                   className="flex-1 h-12 rounded-full border-gray-300 text-gray-700 hover:bg-gray-50"
//                 >
//                   Cancel
//                 </Button>
//                 <Button className="flex-1 h-12 rounded-full bg-red-500 hover:bg-red-600 text-white">
//                   Login
//                 </Button>
//               </div>
//             </TabsContent>

//             <TabsContent value="register" className="space-y-6">
//               <div className="space-y-2">
//                 <Label htmlFor="username" className="text-gray-600 font-normal">
//                   Login
//                 </Label>
//                 <Input
//                   id="username"
//                   placeholder="Username"
//                   className="border-gray-200 focus:border-gray-300 focus:ring-0 h-12"
//                 />
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="password" className="text-gray-600 font-normal">
//                   Password
//                 </Label>
//                 <div className="relative">
//                   <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
//                   <Input
//                     id="password"
//                     type="password"
//                     placeholder="Create your password"
//                     className="border-gray-200 focus:border-gray-300 focus:ring-0 h-12 pl-10"
//                   />
//                 </div>
//               </div>

//               <div className="space-y-2">
//                 <Label
//                   htmlFor="repeat-password"
//                   className="text-gray-600 font-normal"
//                 >
//                   Repeat password
//                 </Label>
//                 <div className="relative">
//                   <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
//                   <Input
//                     id="repeat-password"
//                     type="password"
//                     placeholder="Create your password"
//                     className="border-gray-200 focus:border-gray-300 focus:ring-0 h-12 pl-10"
//                   />
//                 </div>
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="phone" className="text-gray-600 font-normal">
//                   Phone number
//                 </Label>
//                 <div className="relative">
//                   <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
//                   <Input
//                     id="phone"
//                     type="tel"
//                     placeholder="+99899 123 4455"
//                     className="border-gray-200 focus:border-gray-300 focus:ring-0 h-12 pl-10"
//                   />
//                 </div>
//               </div>

//               <div className="flex gap-4 pt-4">
//                 <Button
//                   variant="outline"
//                   className="flex-1 h-12 rounded-full border-gray-300 text-gray-700 hover:bg-gray-50"
//                 >
//                   Cancel
//                 </Button>
//                 <Button className="flex-1 h-12 rounded-full bg-red-500 hover:bg-red-600 text-white">
//                   Register
//                 </Button>
//               </div>
//             </TabsContent>
//           </Tabs>
//         </CardContent>
//       </Card>
//     </div>
//   );
// }
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Lock, Phone } from "lucide-react";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

export default function AuthorizationPage() {
  const [activeTab, setActiveTab] = useState("register");
  const [currentStep, setCurrentStep] = useState<"auth" | "verification">(
    "auth"
  );
  const [phoneNumber, setPhoneNumber] = useState("");

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{
        backgroundImage: "url('/images/auth-bg.png')",
        backgroundSize: "contain",
        backgroundPosition: "top",
        backgroundRepeat: "no-repeat",
      }}
    >
      {currentStep === "auth" ? (
        <Card className="max-w-full w-[490px] p-7.5 bg-white shadow-xl rounded-[20px] gap-7.5">
          <CardHeader className="text-center p-0">
            <h1 className="text-[32px] font-bold text-[#000000]">
              Authorization
            </h1>
          </CardHeader>
          <CardContent className="p-0">
            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              className="w-full"
            >
              <TabsList className="grid w-full grid-cols-2 mb-7.5 bg-[#F7F8F7] p-2.5 h-auto rounded-[12px]">
                <TabsTrigger
                  value="login"
                  className="data-[state=active]:bg-white font-semibold text-[21px] text-[#000000] data-[state=active]:text-[#FF385C] data-[state=active]:shadow-none border-b-2 border-transparent rounded-[10px] pb-2 cursor-pointer"
                >
                  Login
                </TabsTrigger>
                <TabsTrigger
                  value="register"
                  className="data-[state=active]:bg-white font-semibold text-[21px] text-[#000000] data-[state=active]:text-[#FF385C] data-[state=active]:shadow-none border-b-2 border-transparent rounded-[10px] pb-2 cursor-pointer"
                >
                  Register
                </TabsTrigger>
              </TabsList>

              <TabsContent value="login" className="space-y-6">
                <div className="space-y-2">
                  <Label
                    htmlFor="login-username"
                    className="text-gray-600 font-normal"
                  >
                    Login
                  </Label>
                  <Input
                    id="login-username"
                    placeholder="Username"
                    className="border-gray-200 focus:border-gray-300 focus:ring-0 h-12"
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="login-password"
                    className="text-gray-600 font-normal"
                  >
                    Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      id="login-password"
                      type="password"
                      placeholder="Enter your password"
                      className="border-gray-200 focus:border-gray-300 focus:ring-0 h-12 pl-10"
                    />
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <Button
                    variant="outline"
                    className="flex-1 h-12 rounded-full border-gray-300 font-medium text-base text-[#141721] hover:bg-gray-50"
                  >
                    Cancel
                  </Button>
                  <Button className="flex-1 h-12 rounded-[27px] bg-[#FF385C] hover:bg-red-600 font-medium text-base text-white">
                    Login
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="register" className="space-y-6">
                <div className="space-y-2">
                  <Label
                    htmlFor="username"
                    className="text-gray-600 font-normal"
                  >
                    Login
                  </Label>
                  <Input
                    id="username"
                    placeholder="Username"
                    className="border-gray-200 focus:border-gray-300 focus:ring-0 h-12"
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="password"
                    className="text-gray-600 font-normal"
                  >
                    Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="Create your password"
                      className="border-gray-200 focus:border-gray-300 focus:ring-0 h-12 pl-10"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="repeat-password"
                    className="text-gray-600 font-normal"
                  >
                    Repeat password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      id="repeat-password"
                      type="password"
                      placeholder="Create your password"
                      className="border-gray-200 focus:border-gray-300 focus:ring-0 h-12 pl-10"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-gray-600 font-normal">
                    Phone number
                  </Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+99899 123 4455"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="border-gray-200 focus:border-gray-300 focus:ring-0 h-12 pl-10"
                    />
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <Button
                    variant="outline"
                    className="flex-1 h-12 rounded-full border-gray-300 font-medium text-base text-[#141721] hover:bg-gray-50"
                  >
                    Cancel
                  </Button>
                  <Button
                    className="flex-1 h-12 rounded-[27px] bg-[#FF385C] hover:bg-red-600 font-medium text-base text-white"
                    onClick={() => setCurrentStep("verification")}
                  >
                    Register
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      ) : (
        <Card className="max-w-full w-[490px] p-7.5 bg-white shadow-xl rounded-[20px] gap-7.5">
          <CardHeader className="text-center p-0">
            <h1 className="text-[32px] font-bold text-[#000000]">
              Authorization
            </h1>
          </CardHeader>
          <CardContent className="px-8 pb-8">
            <div className="text-center mb-8">
              <p className="text-[#414141] leading-relaxed">
                Enter the 4-digit code from the SMS you have received to
                <br />
                the number +998******44
              </p>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <Label
                  htmlFor="verification-code"
                  className="text-gray-600 font-normal"
                >
                  Code
                </Label>
                <div className="flex justify-center">
                  <InputOTP maxLength={4}>
                    <InputOTPGroup>
                      <InputOTPSlot
                        index={0}
                        className="w-12 h-12 text-lg border-gray-200 focus:border-gray-300"
                      />
                      <InputOTPSlot
                        index={1}
                        className="w-12 h-12 text-lg border-gray-200 focus:border-gray-300"
                      />
                      <InputOTPSlot
                        index={2}
                        className="w-12 h-12 text-lg border-gray-200 focus:border-gray-300"
                      />
                      <InputOTPSlot
                        index={3}
                        className="w-12 h-12 text-lg border-gray-200 focus:border-gray-300"
                      />
                    </InputOTPGroup>
                  </InputOTP>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <Button
                  variant="outline"
                  className="flex-1 h-12 rounded-full border-gray-300 font-medium text-base text-[#141721] hover:bg-gray-50"
                  onClick={() => setCurrentStep("auth")}
                >
                  Cancel
                </Button>
                <Button className="flex-1 h-12 rounded-[27px] bg-[#FF385C] hover:bg-red-600 font-medium text-base text-white">
                  Confirm
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
