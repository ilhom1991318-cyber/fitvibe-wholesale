"use client";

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

import {
  Select,
      SelectContent,
      SelectItem,
      SelectTrigger,
      SelectValue,
} from "@/components/ui/select";

import { Input } from "@/components/ui/input";
import { useUser } from "@/context/user-context";
import { Label } from "@/components/ui/label";
import { YMaps, Map, Placemark, SearchControl, GeolocationControl } from "@pbe/react-yandex-maps";
import api from "@/lib/api/axios";
import { toast } from "react-toastify";
import { getAll } from "@/lib/api/api";
import { Address, useSystem } from "@/context/system-context";
import { useTranslations } from "next-intl";
import * as z from "zod";
import axios from "axios";

const formSchema = z.object({
  user_id: z.number(),
  address: z.string().min(2).max(150),
  lat: z.string().min(2).max(150),
  lng: z.string().min(2).max(150),
  region_id: z.coerce.number().min(1, "Region is required"),
});

interface IProps {
  onSuccess?: () => void;
}

const AddressForm = ({ onSuccess = () => {} }: IProps) => {
  const user = useUser();
  const { setSystem } = useSystem();
  const t = useTranslations();
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [regions, setRegions] = useState([])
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
      region_id: null,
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
    const url = `https://geocode-maps.yandex.ru/1.x/?apikey=43382640-2035-4242-982b-4ebea8775427&geocode=${coords[1].toString()},${coords[0].toString()}&format=json`;

    api
      .get(url)
      .then((response) => {
        const result =
          response.data.response.GeoObjectCollection.featureMember[0].GeoObject
            .metaDataProperty.GeocoderMetaData.text;
        if (result.includes("Узбекистан")) {
          form.setValue("address", result);
        } else {
          toast.error(t("Please select a location in Uzbekistan"));
        }
      })
      .catch((error) => console.error("Error:", error));
  };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setLoading(true);
    try {
      await api.post("/profile/addresses", values);
      toast.success(t("Address added successfully"));
      const token = localStorage.getItem("token");
      getAll<Address>("/profile/addresses", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
        .then((data) => {
          setSystem((prev) => {
            return {
              ...prev,
              addresses: data.data,
            };
          });
        })
        .catch(() => {});
      onSuccess();
      // Reset form and close dialog
      form.reset();
      setOpen(false);
    } catch (error) {
      console.error("Error creating address:", error);
      const errorMessage =
        error.response?.data?.message || t("Failed to add address");
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const loadRegions = () => {
    axios
        .get(`${process.env.NEXT_PUBLIC_API_URL}/regions?_f=json`)
        .then(({ data }) => {
          const rawItems = data.data;

          // frontendda region markazlari qo‘shiladi
          const withCenters = rawItems.map((region) => {
            const centerMap: Record<string, [number, number]> = {
              "Андижанская область": [40.7830, 72.3500],
              "Ферганская область": [40.3894, 71.7870],
              "Ташкентская область": [41.3111, 69.2797],
              "Самаркандская область": [39.6542, 66.9597],
              "Бухарская область": [39.7675, 64.4234],
              "Навоийская область": [40.0844, 65.3792],
              "Кашкадарьинская область": [38.8333, 66.0833],
              "Хорезмская область": [41.5500, 60.6333],
              "Сурхандарьинская область": [37.9400, 67.5700],
              "Наманганская область": [41.0000, 71.6726],
              "Джизакская область": [40.1250, 67.8250],
              "Сырдарьинская область": [40.8468, 68.6616],
              "Каракалпакстан": [43.7683, 59.0015],
            };

            return {
              ...region,
              center: centerMap[region.name_ru] ?? [41.311081, 69.240562], // fallback: Tashkent
            };
          });

          setRegions(withCenters);
        })
        .catch((error) => {
          console.error("Error fetching regions", error);
        });
  };

  useEffect(() => {
    loadRegions()
  }, [])

  return (
    <div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger>
          <div className="h-[40px] px-6 rounded-[8px] flex items-center justify-center bg-[#456558] text-white font-medium text-sm cursor-pointer">
            + {t("Add new address")}
          </div>
        </DialogTrigger>
        <DialogContent className="z-50">
          <DialogHeader>
            <DialogTitle>{t("Add New Address")}</DialogTitle>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                <div>
                  <Label htmlFor="map">{t("Select Location")}</Label>


                  <div className='mt-5 mb-5'>
                    <FormField
                        control={form.control}
                        name="region_id"
                        render={({ field }) => (
                            <FormItem>
                              <FormLabel>{t("Region")}</FormLabel>
                              <FormControl>
                                <Select
                                    onValueChange={(val) => {
                                      const selectedId = Number(val);
                                      field.onChange(selectedId);

                                      const selectedRegion = regions.find((r) => r.id === selectedId);
                                      if (selectedRegion?.center) {
                                        setMapCenter(selectedRegion.center);
                                        setMarkerCoords(selectedRegion.center);
                                        form.setValue("lat", selectedRegion.center[0].toString());
                                        form.setValue("lng", selectedRegion.center[1].toString());
                                      }
                                    }}
                                    value={field.value?.toString()}
                                >
                                  <SelectTrigger className="w-full">
                                    <SelectValue placeholder={t("Select region")} />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {regions.map((region) => (
                                        <SelectItem key={region.id} value={region.id.toString()}>
                                          {region.name_ru}
                                        </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                        )}
                    />
                  </div>

                  <YMaps
                    query={{ apikey: "96fc546a-9f42-4bea-bcf5-834dbb489e9d" }}
                  >
                    <div className="h-[300px] rounded-xl overflow-hidden border mt-2">
                      <Map
                        state={{ center: mapCenter, zoom: 12 }}
                        width="100%"
                        height="100%"
                        onClick={handleMapClick}
                      >
                        <SearchControl options={{ float: "right" }} />
                        <GeolocationControl options={{ float: "left" }} />
                        <Placemark geometry={markerCoords} />
                      </Map>
                    </div>
                  </YMaps>
                </div>

                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("Address")}</FormLabel>
                      <FormControl>
                        <Input placeholder={t("Your address")} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                    type="button"
                    onClick={form.handleSubmit(onSubmit)}
                    className="w-full"
                    disabled={loading}
                >
                  {loading ? t("Adding") : t("Submit")}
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
