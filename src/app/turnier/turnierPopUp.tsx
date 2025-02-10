"use client";

import * as React from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Datepicker } from "@/components/commons/datepicker";

export function TurnierPopUp() {
  const router = useRouter(); // Router-Instanz

  // Formulardaten im State verwalten
  const [formData, setFormData] = useState({
    turniername: "",
    strasse: "",
    ort: "",
    plz: "",
    max_teilnehmer: "",
    spielfelder: "",
    turnierlizenz: "",
    turnierdatum: "",
    deadline: "",
  });

  // Formular zurücksetzen
  const handleReset = () => {
    setFormData({
      turniername: "",
      strasse: "",
      ort: "",
      plz: "",
      max_teilnehmer: "",
      spielfelder: "",
      turnierlizenz: "",
      turnierdatum: "",
      deadline: "",
    });
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <Card className="w-[700px]">
        <CardHeader>
          <CardTitle>Turnier erstellen</CardTitle>
          <CardDescription>
            Erstelle in wenigen Schritten dein Tennis-Turnier!
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <div className="grid grid-cols-2 gap-6">
              {/* Linke Spalte */}
              <div className="flex flex-col space-y-3">
                <Label htmlFor="turniername">Turniername:</Label>
                <Input
                  id="turniername"
                  placeholder="Benenne dein Turnier!"
                  value={formData.turniername}
                  onChange={(e) =>
                    setFormData({ ...formData, turniername: e.target.value })
                  }
                />

                <Label htmlFor="max_teilnehmer">Maximale Teilnehmer:</Label>
                <Input
                  id="max_teilnehmer"
                  placeholder="Max. Anzahl Spieler"
                  value={formData.max_teilnehmer}
                  onChange={(e) =>
                    setFormData({ ...formData, max_teilnehmer: e.target.value })
                  }
                />

                <Label htmlFor="spielfelder">Anzahl Spielfelder:</Label>
                <Input
                  id="spielfelder"
                  placeholder="Auf wie vielen Feldern wird gespielt?"
                  value={formData.spielfelder}
                  onChange={(e) =>
                    setFormData({ ...formData, spielfelder: e.target.value })
                  }
                />

                <Label htmlFor="turnierdatum">Turnierdatum:</Label>
                <Datepicker />

                <Label htmlFor="deadline">Deadline der Anmeldefrist:</Label>
                <Datepicker />
              </div>

              {/* Rechte Spalte */}
              <div className="flex flex-col space-y-3">
                <Label htmlFor="turnierlizenz">Turnierlizenz:</Label>
                <Select
                  value={formData.turnierlizenz}
                  onValueChange={(value) =>
                    setFormData({ ...formData, turnierlizenz: value })
                  }
                >
                  <SelectTrigger id="turnierlizenz">
                    <SelectValue placeholder="Auswählen" />
                  </SelectTrigger>
                  <SelectContent position="popper">
                    <SelectItem value="turnierlizenz_benoetigt">
                      Turnierlizenz benötigt
                    </SelectItem>
                    <SelectItem value="turnierlizenz_nicht_benoetigt">
                      Keine Turnierlizenz benötigt
                    </SelectItem>
                  </SelectContent>
                </Select>

                {/* Adresse-Abschnitt */}
                <div>
                  <Label htmlFor="adresse">Adresse:</Label>
                  <div className="flex flex-col space-y-2 pl-4">
                    <Label htmlFor="strasse"></Label>
                    <Input
                      id="strasse"
                      placeholder="Straße, Hausnummer"
                      value={formData.strasse}
                      onChange={(e) =>
                        setFormData({ ...formData, strasse: e.target.value })
                      }
                    />

                    <Label htmlFor="ort"></Label>
                    <Input
                      id="ort"
                      placeholder="Ort"
                      value={formData.ort}
                      onChange={(e) =>
                        setFormData({ ...formData, ort: e.target.value })
                      }
                    />

                    <Label htmlFor="plz"></Label>
                    <Input
                      id="plz"
                      placeholder="PLZ"
                      value={formData.plz}
                      onChange={(e) =>
                        setFormData({ ...formData, plz: e.target.value })
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="outline" onClick={handleReset}>
            Zurücksetzen
          </Button>
          <Button
            className="bg-emerald-400 hover:bg-emerald-500"
            onClick={() => router.push("/dashboard")}
          >
            Erstellen
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
