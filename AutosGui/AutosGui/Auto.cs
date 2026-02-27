using System;

namespace AutosGui
{
    public class Auto
    {
        public int KolcsonzesSzama { get; set; }
        public string Ugyfel { get; set; }
        public string Rendszam { get; set; }
        public string Automarka { get; set; }
        public string Automodell { get; set; }
        public decimal NapiDij { get; set; }
        public DateTime Mettol { get; set; }
        public DateTime Meddig { get; set; }

        public decimal TeljesDij()
        {
            return (Meddig - Mettol).Days * NapiDij;
        }
    }
}