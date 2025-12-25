using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GymFitManager.BL.BE
{
    public class EntrenadorBE
    {
        public int IdEntrenador { get; set; }
        public string Nombre { get; set; } = null!;
        public string Especialidad { get; set; } = null!;
        public string Telefono { get; set; } = null!;
        public bool Activo { get; set; }
    }
}
