// Smart Egg Incubator — Arduino Nano Controller
// Team No. 12 | Sanjivani University | Academic Year 2026-2027
// Project Guide: Dr. Kiran Wakchaure

#include <Wire.h>
#include <hd44780.h>
#include <hd44780ioClass/hd44780_I2Cexp.h>
#include <DHT.h>

#define DHTPIN     2
#define DHTTYPE    DHT22
#define RELAY_PIN  9
#define BUZZER_PIN 10

// Most relay modules turn ON with a LOW signal.
// Depending on the relay test, these may need to be reversed.
#define RELAY_ON   LOW
#define RELAY_OFF  HIGH

const float HEATER_ON_TEMP  = 36.5;
const float HEATER_OFF_TEMP = 37.5;

DHT dht(DHTPIN, DHTTYPE);
hd44780_I2Cexp lcd;

bool heaterOn = false;

void setup() {
  Serial.begin(9600);

  digitalWrite(RELAY_PIN, RELAY_OFF);
  pinMode(RELAY_PIN, OUTPUT);

  pinMode(BUZZER_PIN, OUTPUT);
  digitalWrite(BUZZER_PIN, LOW);

  dht.begin();

  lcd.begin(16, 2);
  lcd.backlight();
  lcd.print("INCUBATOR");
  delay(1500);
  lcd.clear();
}

void loop() {
  float temp = dht.readTemperature();
  float hum  = dht.readHumidity();

  if (isnan(temp) || isnan(hum)) {
    heaterOn = false;
    digitalWrite(RELAY_PIN, RELAY_OFF);
    digitalWrite(BUZZER_PIN, LOW);

    lcd.setCursor(0, 0);
    lcd.print("Sensor Error    ");
    lcd.setCursor(0, 1);
    lcd.print("Check DHT22     ");
    delay(2000);
    return;
  }

  if (temp <= HEATER_ON_TEMP) {
    heaterOn = true;
  } else if (temp >= HEATER_OFF_TEMP) {
    heaterOn = false;
  }

  digitalWrite(RELAY_PIN, heaterOn ? RELAY_ON : RELAY_OFF);

  // Activate the buzzer when the temperature is too high.
  if (temp >= HEATER_OFF_TEMP) {
    tone(BUZZER_PIN, 2000);
  } else {
    noTone(BUZZER_PIN);
  }

  lcd.setCursor(0, 0);
  lcd.print("Temp:");
  lcd.print(temp, 1);
  lcd.write((uint8_t)223);
  lcd.print("C      ");

  lcd.setCursor(0, 1);
  lcd.print("H:");
  lcd.print(hum, 0);
  lcd.print("% Heat:");
  lcd.print(heaterOn ? "ON " : "OFF");

  Serial.print("Temp: ");
  Serial.print(temp);
  Serial.print(" C | Humidity: ");
  Serial.print(hum);
  Serial.print("% | Heater: ");
  Serial.println(heaterOn ? "ON" : "OFF");

  delay(2000);
}
