const soap   = require('soap');
const express = require('express');
const fs      = require('fs');
const path    = require('path');

const app  = express();
const PORT = 9000;


const temperatureService = {
  TemperatureService: {
    TemperaturePort: {

      
      CelsiusToFahrenheit: function(args) {
        const celsius = parseFloat(args.value);
        // F = C × 9/5 + 32
        const result  = celsius * (9 / 5) + 32;

        console.log(`[C→F] ${celsius}°C = ${result.toFixed(2)}°F`);
        return { result };
      },

     
      FahrenheitToCelsius: function(args) {
        const fahrenheit = parseFloat(args.value);
        // C = (F - 32) × 5/9
        const result     = (fahrenheit - 32) * (5 / 9);

        console.log(`[F→C] ${fahrenheit}°F = ${result.toFixed(2)}°C`);
        return { result };
      },


      CelsiusToKelvin: function(args) {
        const celsius = parseFloat(args.value);

        // Validation : -273.15°C est le zéro absolu (0 Kelvin)
        // Aucune température ne peut être inférieure à cette valeur
        if (celsius < -273.15) {
          throw {
            Fault: {
              Code:   { Value: 'BELOW_ABSOLUTE_ZERO' },
              Reason: { Text: `${celsius}°C est inférieur au zéro absolu (-273.15°C)` }
            }
          };
        }

        // K = C + 273.15
        const result = celsius + 273.15;

        console.log(`[C→K] ${celsius}°C = ${result.toFixed(2)} K`);
        return { result };
      }

    }
  }
};


// Lire le fichier temperature.wsdl dans le même dossier
const wsdlPath = path.join(__dirname, 'temperature.wsdl');
const wsdl     = fs.readFileSync(wsdlPath, 'utf8');

// Démarrer le serveur HTTP
app.listen(PORT, function() {
  console.log('\n🌡️  ============================================');
  console.log(`    TemperatureService démarré !`);
  console.log(`    URL    : http://localhost:${PORT}/temperature`);
  console.log(`    WSDL   : http://localhost:${PORT}/temperature?wsdl`);
  console.log('    ============================================');
  console.log('    Opérations disponibles :');
  console.log('      • CelsiusToFahrenheit  (F = C × 9/5 + 32)');
  console.log('      • FahrenheitToCelsius  (C = (F-32) × 5/9)');
  console.log('      • CelsiusToKelvin      (K = C + 273.15)');
  console.log('    ============================================\n');

  // Attacher le service SOAP à Express
  soap.listen(app, '/temperature', temperatureService, wsdl);
});