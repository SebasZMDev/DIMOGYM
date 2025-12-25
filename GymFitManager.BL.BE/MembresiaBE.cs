using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GymFitManager.BL.BE
{
    public class MembresiaBE
    {
        public int IdMembresia { get; set; }
        public string? Nombre { get; set; }
        public decimal Precio { get; set; }
        public int DuracionDias { get; set; }
        public bool Activo { get; set; }
    }
}
