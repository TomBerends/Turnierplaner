# Fachliche Projektdokumentation

Im Folgenden sollen einige fachliche und organisatorische Details zum vorliegenden Projekt bis zur Abgabe in Kurzform vollständig dokumentiert werden.

## Projektbeschreibung

Hier ist eine Kurzbeschreibung zum Projekt einzufügen.

## Code of Conduct

Uns ist es wichtig ein offenes und inklusives Miteinander zu fördern, daher sollen alle Teilnehmenden den Code of Conduct beachten.
Bei Zuwiderhandlung oder offensiven Verhalten muss mit entsprechenden Konsequenzen gerechnet werden.

## Projektmanagement

Das Projekt wird mit der Kanban-Methode durchgeführt. Das Kanban-Board enthält Tickets, welche Elemente aus dem agilen
Manifesto enthält. So werden zum Teil Stories erstellt und darunter Task gegliedert. Die Struktur erlaubt auch Sub-Tasks,
welche unter andere Tasks gegliedert werden. Hier wird nicht rigorös an Methodik festgehalten, sondern die Elemente werden so verwendet,
wie es als organisatorisch sinnvoll erachtet wird. Die Tasks werden in Kompetenzen, wie _Design UI/UX_ oder _Backend-Integration_ unterteilt, um diese effizient an die Teammitglieder
zu verteilen.

### Beispiel

`[Story]: Turnierbaum`

```
## Beschreibung
### Story
Ich als Turnierveranstalter möchte mir einen Turnierbaum, basierend auf einem KO-System, generieren lassen können, welchen ich für meine Veranstaltungen nutzen kann. Der Turnierbaum sollte sich dynamisch an Gegebenheiten anpassen, da sich bspw. die Anzahl der Teilnehmer kurzfristig ändern können. Der Turnierbaum sollte die Spielstärke der Teilnehmer berücksichtigen, damit auch schwächere Spieler eine Zeit lang mitkämpfen können und die Spiele spannend bleiben. Außerdem möchte ich den Turnierbaum dargestellt bekommen und manuell bearbeiten können. Der Turnierbaum sollte intuitiv dargestellt werden können, damit sich Teilnehmer schnell zurecht finden können. Da ich auch in den Turnierräumen den Turnierbaum aushängen möchte und diesen möglicherweise auch außerhalb der Website mit Teilnehmern teilen möchte, soll der Turnierbaum in andere (druckbare) Formate exportierbar sein.
### Weitere Informationen
- Andere Turnierarten als KO-System liegen (zunächst) Out-Of-Scope.
- Ein Design-technischer Vorlauf findet sich im Anhang.

## Anhänge
![Image](https://github.com/user-attachments/assets/62c590ed-af71-45a6-ab18-3f1f363b6b64)
```

---

`[Task]: Design UI/UX | Turnierbaum Design konzipieren`

```
## Beschreibung
### Task
Es ist ein Design-Konzept für die Darstellung und Interaktivität des Turnierbaums zu entwickeln. Hierbei ist insbesondere zu beachten:
- Interaktivität des Turnierbaumes
- Einarbeitung von Nutzerprofilen
- Exportmöglichkeiten wie PDF/XLSX
- Darstellungsmöglichkeiten
### Weitere Informationen
- **Übergeordnete Story: #18**
- **Blocks: #19**
- In der Story ist ein Design-Vorlauf zu finden.
```

---

Es findet im Team ein Weekly statt, in dem abgeschlossene/offene Aufgaben besprochen und verteilt werden, Probleme besprochen werden,
und auf die 'main'-Branch gemergt wird.

## Projektmitarbeitende

Hier sind Mitarbeitende des Projekts, deren Aufgabenbereich und Verantwortung aufzuführen.

## Seiten- und Funktionsumfang

Hier ist eine stichwortartige Gegenüberstellung der geplanten und tatsächlich umgesetzten Anforderungen zu dokumentieren.

# Technische Projektdokumentation

Im Folgenden sollen einige technische Details zum vorliegenden Projekt bis zur Abgabe in Kurzform vollständig dokumentiert werden.

## Installation

Hier ist eine kurze Anleitung für die Dozenten zu hinterlegen, wie die Anwendung inklusive Testdaten lokal gestartet und benutzt werden kann. Dies umfasst z.B. die Installation und den Start der Anwendung und Datenbank.

Vor der Ausführung muss eine Datei mit dem Namen `.env.local` nach dem Schema der Datei `.env.local.example` erstellt werden.

## Zugangsdaten

Hier sind bereits angelegte Test-Benutzerprofile, deren Beschreibung und Zugangsdaten aufzulisten.

- maxi.musterfrau@gmail.com
- passwort123
