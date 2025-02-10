"use client";

import * as React from "react";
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
  return (
    <div className="flex justify-center items-center h-screen">
      <Card className="w-[700px]"> {/* Breiteres Card für 2 Spalten */}
        <CardHeader>
          <CardTitle>Turnier erstellen</CardTitle>
          <CardDescription>Erstelle in wenigen Schritten dein Tennis-Turnier!</CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <div className="grid grid-cols-2 gap-6"> {/* Grid mit 2 Spalten */}
              
              {/* Linke Spalte */}
              <div className="flex flex-col space-y-3">
                <Label htmlFor="turniername">Turniername:</Label>
                <Input id="turniername" placeholder="Benenne dein Turnier!" />

                <Label htmlFor="max_teilnehmer">Maximale Teilnehmer:</Label>
                <Input id="max_teilnehmer" placeholder="Max. Anzahl Spieler" />

                <Label htmlFor="spielfelder">Anzahl Spielfelder:</Label>
                <Input id="spielfelder" placeholder="Auf wie vielen Feldern wird gespielt?" />

                <Label htmlFor="turnierdatum">Turnierdatum:</Label>
                <Datepicker />

                <Label htmlFor="deadline">Deadline der Anmeldefrist:</Label>
                <Datepicker />
              </div>

              {/* Rechte Spalte */}
              <div className="flex flex-col space-y-3">
                <Label htmlFor="turnierlizenz">Turnierlizenz:</Label>
                <Select>
                  <SelectTrigger id="turnierlizenz">
                    <SelectValue placeholder="Auswählen" />
                  </SelectTrigger>
                  <SelectContent position="popper">
                    <SelectItem value="turnierlizenz_benoetigt">Turnierlizenz benötigt</SelectItem>
                    <SelectItem value="turnierlizenz_nicht_benoetigt">Keine Turnierlizenz benötigt</SelectItem>
                  </SelectContent>
                </Select>

                {/* Adresse-Abschnitt */}
                <div>
                    <Label htmlFor="adresse">Adresse:</Label>
                  <div className="flex flex-col space-y-2 pl-4">
                    <Label htmlFor="strasse"></Label>
                    <Input id="strasse" placeholder="Straße, Hausnummer" />

                    <Label htmlFor="ort"></Label>
                    <Input id="ort" placeholder="Ort" />

                    <Label htmlFor="plz"></Label>
                    <Input id="plz" placeholder="PLZ" />
                  </div>
                </div>
              </div>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="outline">Abbrechen</Button>
          <Button className="bg-emerald-400 hover:bg-emerald-500">Erstellen</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
