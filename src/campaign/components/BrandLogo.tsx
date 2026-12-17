import {CanvasImage, staticFile} from 'remotion';
import {campaign} from '../data/campaign';

/** Display crop only: the supplied logo file remains untouched. */
export const BrandLogo = ({width = 350}: {width?: number}) => <div style={{width, height:width * .65, overflow:'hidden', position:'relative', mixBlendMode:'multiply'}}>
  <CanvasImage name="Original Study Abroad Consultant logo" src={staticFile(campaign.logo)} style={{position:'absolute', width:width * 1.94, maxWidth:'none', height:'auto', left:-width * .47, top:-width * .31}}/>
</div>;
