import { z } from "zod";
import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useUser } from "@/context/user-context";
import { Label } from "@/components/ui/label";
import { YMaps, Map, Placemark } from "@pbe/react-yandex-maps";
import api from "@/lib/api/axios";
import { toast } from "react-toastify";

const formSchema = z.object({
  user_id: z.number(),
  address: z.string().min(2).max(150),
  lat: z.string().min(2).max(150),
  lng: z.string().min(2).max(150),
});

interface IProps {
  onSuccess?: () => void;
}

const AddressForm = ({ onSuccess = () => {} }: IProps) => {
  const user = useUser();
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const defaultCoords: [number, number] = [41.311081, 69.240562]; // Fallback: Tashkent

  const [markerCoords, setMarkerCoords] =
    useState<[number, number]>(defaultCoords);
  const [mapCenter, setMapCenter] = useState<[number, number]>(defaultCoords);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      user_id: user?.user?.id ?? 0,
      address: "",
      lat: "41.311081",
      lng: "69.240562",
    },
  });

  useEffect(() => {
    if (user?.user?.id) {
      form.setValue("user_id", user?.user?.id);
    }

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coords: [number, number] = [
            position.coords.latitude,
            position.coords.longitude,
          ];
          setMarkerCoords(coords);
          setMapCenter(coords);
          form.setValue("lat", coords[0].toString());
          form.setValue("lng", coords[1].toString());
        },
        (error) => {
          console.warn("Geolocation error:", error.message);
        }
      );
    }
  }, [user?.user?.id]);

  const handleMapClick = (e: unknown) => {
    const coords = (
      e as unknown as { get: (key: string) => [number, number] }
    ).get("coords");
    setMarkerCoords(coords);
    form.setValue("lat", coords[0].toString());
    form.setValue("lng", coords[1].toString());
  };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setLoading(true);
    try {
      const response = await api.post("/profile/addresses", values);
      toast.success("Address added successfully!");
      console.log("Address created:", response.data);
      onSuccess();
      // Reset form and close dialog
      form.reset();
      setOpen(false);
    } catch (error) {
      console.error("Error creating address:", error);
      const errorMessage =
        error.response?.data?.message || "Failed to add address";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger>
          <div className="h-[40px] px-6 rounded-[8px] flex items-center justify-center bg-[#456558] text-white font-medium text-sm cursor-pointer">
            + Add new address
          </div>
        </DialogTrigger>
        <DialogContent className="z-100">
          <DialogHeader>
            <DialogTitle>Add New Address</DialogTitle>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Address</FormLabel>
                      <FormControl>
                        <Input placeholder="Your address" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div>
                  <Label htmlFor="map">Select Location</Label>
                  <YMaps
                    query={{ apikey: "96fc546a-9f42-4bea-bcf5-834dbb489e9d" }}
                  >
                    <div className="h-[300px] rounded-xl overflow-hidden border mt-2">
                      <Map
                        defaultState={{ center: mapCenter, zoom: 12 }}
                        width="100%"
                        height="100%"
                        onClick={handleMapClick}
                      >
                        <Placemark geometry={markerCoords} />
                      </Map>
                    </div>
                  </YMaps>
                </div>

                {/* Hidden Inputs to submit lat/lng */}
                <FormField
                  control={form.control}
                  name="lat"
                  render={({ field }) => (
                    <FormItem className="hidden">
                      <FormControl>
                        <Input {...field} readOnly />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="lng"
                  render={({ field }) => (
                    <FormItem className="hidden">
                      <FormControl>
                        <Input {...field} readOnly />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? "Adding..." : "Submit"}
                </Button>
              </form>
            </Form>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AddressForm;
