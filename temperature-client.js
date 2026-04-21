const soap = require('soap');

const WSDL_URL = 'http://localhost:9000/temperature?wsdl';

async function main() {
  try {
    // Créer le client SOAP
    const client = await soap.createClientAsync(WSDL_URL);

    console.log('✅ Client Temperature connecté !');
    console.log('🚀 Opérations disponibles:', Object.keys(client.TemperatureService.TemperaturePort));

    // =============================================
    // Tests : Celsius → Fahrenheit
    // Formule : F = C × 9/5 + 32
    // =============================================
    console.log('\n--- Celsius → Fahrenheit ---\n');

    // Point de congélation de l'eau
    const r1 = await client.CelsiusToFahrenheitAsync({ value: 0 });
    console.log(`  0°C  = ${r1[0].result}°F`);      // 32

    // Point d'ébullition de l'eau
    const r2 = await client.CelsiusToFahrenheitAsync({ value: 100 });
    console.log(`100°C  = ${r2[0].result}°F`);      // 212

    // Température du corps humain
    const r3 = await client.CelsiusToFahrenheitAsync({ value: 37 });
    console.log(` 37°C  = ${r3[0].result}°F`);      // 98.6

    // Température négative (hiver)
    const r4 = await client.CelsiusToFahrenheitAsync({ value: -10 });
    console.log(`-10°C  = ${r4[0].result}°F`);      // 14

    // =============================================
    // Tests : Fahrenheit → Celsius
    // Formule : C = (F - 32) × 5/9
    // =============================================
    console.log('\n--- Fahrenheit → Celsius ---\n');

    const r5 = await client.FahrenheitToCelsiusAsync({ value: 32 });
    console.log(` 32°F  = ${r5[0].result}°C`);      // 0

    const r6 = await client.FahrenheitToCelsiusAsync({ value: 212 });
    console.log(`212°F  = ${r6[0].result}°C`);      // 100

    const r7 = await client.FahrenheitToCelsiusAsync({ value: 98.6 });
    console.log(`98.6°F = ${r7[0].result}°C`);      // 37

    const r8 = await client.FahrenheitToCelsiusAsync({ value: 14 });
    console.log(` 14°F  = ${r8[0].result}°C`);      // -10

    // =============================================
    // Tests : Celsius → Kelvin
    // Formule : K = C + 273.15
    // =============================================
    console.log('\n--- Celsius → Kelvin ---\n');

    // Point de congélation
    const r9 = await client.CelsiusToKelvinAsync({ value: 0 });
    console.log(`    0°C = ${r9[0].result} K`);     // 273.15

    // Point d'ébullition
    const r10 = await client.CelsiusToKelvinAsync({ value: 100 });
    console.log(`  100°C = ${r10[0].result} K`);    // 373.15

    // Zéro absolu exact
    const r11 = await client.CelsiusToKelvinAsync({ value: -273.15 });
    console.log(`-273.15°C = ${r11[0].result} K`);  // 0

    // Température ambiante
    const r12 = await client.CelsiusToKelvinAsync({ value: 25 });
    console.log(`   25°C = ${r12[0].result} K`);    // 298.15

    // =============================================
    // Test d'erreur : en dessous du zéro absolu
    // =============================================
    console.log('\n--- Test erreur : température impossible ---\n');

    try {
      await client.CelsiusToKelvinAsync({ value: -300 });
    } catch (error) {
      console.log('❌ Erreur capturée:', error.root?.Envelope?.Body?.Fault?.Reason?.Text || error.message);
    }

    try {
      await client.CelsiusToKelvinAsync({ value: -500 });
    } catch (error) {
      console.log('❌ Erreur capturée:', error.root?.Envelope?.Body?.Fault?.Reason?.Text || error.message);
    }

    console.log('\n✅ Tous les tests terminés !');

  } catch (error) {
    console.error('Erreur de connexion:', error.message);
    console.error('Assurez-vous que temp-server.js est lancé sur le port .');
  }
}

main();
