using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GymFitManager.BL.BE
{
    public class RutinaBE
    {
        public int IdRutina { get; set; }
        public int IdSocio { get; set; }
        public string Nombre { get; set; } = null!;
        public DateTime FechaCreacion { get; set; }

        public List<RutinaDetalleBE> Detalles { get; set; } = new();
    }
}
