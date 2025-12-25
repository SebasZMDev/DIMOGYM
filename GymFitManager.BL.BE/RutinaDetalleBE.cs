using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GymFitManager.BL.BE
{
    public class RutinaDetalleBE
    {
        public int IdDetalle { get; set; }
        public int IdRutina { get; set; }
        public string Ejercicio { get; set; } = null!;
        public int Series { get; set; }
        public int Repeticiones { get; set; }
        public double PesoKg { get; set; }
    }
}
