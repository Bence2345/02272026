using System;
using System.Collections.Generic;
using System.Linq;
using System.IO;
using System.Globalization;

namespace Autos
{
    class Program
    {
        static void Main(string[] args)
        {
            List<Auto> kolcsonzesek = new List<Auto>();
            string fajlNev = "kolcsonzesek.csv";

            var sorok = File.ReadAllLines(fajlNev).Skip(1);

            foreach (var sor in sorok)
            {
                var adatok = sor.Split(';')
                                 .Select(x => x.Trim('"'))
                                 .ToArray();

                Auto auto = new Auto(
                    int.Parse(adatok[0]),
                    adatok[1],
                    adatok[2],
                    adatok[3],
                    adatok[4],
                    decimal.Parse(adatok[5]),
                    DateTime.Parse(adatok[6]),
                    DateTime.Parse(adatok[7])
                );

                kolcsonzesek.Add(auto);
            }

            Console.WriteLine($"Kölcsönzések száma: {kolcsonzesek.Count}");

            var legdragabb = kolcsonzesek
                .OrderByDescending(k => (k.Meddig - k.Mettol).Days * k.NapiDij)
                .First();

            decimal legdragabbAr = (legdragabb.Meddig - legdragabb.Mettol).Days * legdragabb.NapiDij;

            Console.WriteLine("Legdrágább kölcsönzés:");
            Console.WriteLine($"{legdragabb.Ugyfel} - {legdragabb.Automarka} {legdragabb.Automodell} - {legdragabbAr} Ft");

            var legnepszerubbMarka = kolcsonzesek
                .GroupBy(k => k.Automarka)
                .OrderByDescending(g => g.Count())
                .First();

            Console.WriteLine($"Legnépszerűbb autómárka: {legnepszerubbMarka.Key} ({legnepszerubbMarka.Count()} db)");

            var legtobbUgyfel = kolcsonzesek
                .GroupBy(k => k.Ugyfel)
                .OrderByDescending(g => g.Count())
                .First();

            Console.WriteLine($"Legtöbb autót kölcsönző ügyfél: {legtobbUgyfel.Key} ({legtobbUgyfel.Count()} db)");

            double atlagNap = kolcsonzesek
                .Average(k => (k.Meddig - k.Mettol).Days);

            Console.WriteLine($"Átlagos kölcsönzési időtartam: {atlagNap:F2} nap");

            decimal osszesDij = kolcsonzesek
                .Sum(k => (k.Meddig - k.Mettol).Days * k.NapiDij);

            Console.WriteLine($"Összesített díj: {osszesDij} Ft");

            int december2025 = kolcsonzesek
                .Count(k => k.Mettol.Year == 2025 && k.Mettol.Month == 12);

            Console.WriteLine($"2025 decemberi kölcsönzések száma: {december2025} db");

            Console.Write("Adjon meg egy ügyfél nevet: ");
            string keresettUgyfel = Console.ReadLine();

            var ugyfelKolcsonzesei = kolcsonzesek
                .Where(k => k.Ugyfel.Equals(keresettUgyfel, StringComparison.OrdinalIgnoreCase))
                .ToList();

            if (ugyfelKolcsonzesei.Count == 0)
            {
                Console.WriteLine("Nincs ilyen ügyfél.");
            }
            else
            {
                foreach (var k in ugyfelKolcsonzesei)
                {
                    int napok = (k.Meddig - k.Mettol).Days;
                    decimal dij = napok * k.NapiDij;

                    Console.WriteLine($"{k.Automarka} {k.Automodell} | {k.Mettol:yyyy.MM.dd} - {k.Meddig:yyyy.MM.dd} | {dij} Ft");
                }

                string ujFajlNev = $"{keresettUgyfel.Replace(" ", "_")}_kolcsonzesei.csv";

                using (StreamWriter sw = new StreamWriter(ujFajlNev))
                {
                    foreach (var k in ugyfelKolcsonzesei)
                    {
                        int napok = (k.Meddig - k.Mettol).Days;
                        decimal dij = napok * k.NapiDij;

                        sw.WriteLine($"\"{k.KolcsonzesSzama}\";\"{k.Ugyfel}\";\"{k.Automarka}\";\"{k.Automodell}\";\"{k.NapiDij}\";\"{k.Mettol}\";\"{k.Meddig}\";\"{dij}\"");
                    }
                }

                Console.WriteLine($"Adatok elmentve: {ujFajlNev}");
            }

            Console.ReadKey();
        }
    }
}