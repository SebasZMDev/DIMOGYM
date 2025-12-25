using GymFitManager.BL.BE;
using GymFitManager.DL.DALC;


namespace GymFitManager.BL.BC
{
    public class UtilsBC
    {
        private UtilsDALC UtilsDALC = new UtilsDALC();
        public List<TipoDocumentoBE> ListarTiposDocumento()
        {
            return UtilsDALC.ListarTiposDocumento();    
        }
        public List<SexoBE> ListarSexo()
        {
            return UtilsDALC.ListarSexo();
        }
        public List<MetodoPagoBE> ListarMetodoPago()
        {
            return UtilsDALC.ListarMetodoPago();
        }
        public List<MembresiaBE> ListarMembresias()
        {
            return UtilsDALC.ListarMembresias();
        }


    }
}
