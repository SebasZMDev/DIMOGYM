using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GymFitManager.BL.BE
{
    public class ClaseGrupoBE
    {
        public int IdClase { get; set; }
        public string Nombre { get; set; } = null!;
        public int IdEntrenador { get; set; }
        public DateTime Horario { get; set; }
        public int Capacidad { get; set; }
    }
}
