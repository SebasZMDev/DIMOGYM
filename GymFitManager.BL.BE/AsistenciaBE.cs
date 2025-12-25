using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GymFitManager.BL.BE
{
    public class AsistenciaBE
    {
        public int IdAsistencia { get; set; }
        public int IdSocio { get; set; }
        public int? IdClase { get; set; }
        public DateTime Fecha { get; set; }
    }
}
