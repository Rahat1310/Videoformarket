import { MyComposition } from "./Composition";
import { Composition, Folder, Still } from "remotion";
import { StudyInChina, Opening, Experience, Finale } from "./StudyInChina";
import {
  HookStyleFrame, ChinaStyleFrame, ScholarshipStyleFrame,
  MajorsStyleFrame, WhatsAppStyleFrame,
} from "./campaign/StyleFrames";
import {MotionPrototype} from './campaign/MotionPrototype';
import {HookScene} from './campaign/scenes/HookScene';
import {SkillsScene} from './campaign/scenes/SkillsScene';
import {ChinaDiplomaAd,CampaignAudio} from './campaign/ChinaDiplomaAd';
import {ChinaReveal} from './campaign/scenes/ChinaReveal';
import {ScholarshipScene} from './campaign/scenes/ScholarshipScene';
import {AccommodationScene} from './campaign/scenes/AccommodationScene';
import {LearningScene} from './campaign/scenes/LearningScene';
import {MajorsScene} from './campaign/scenes/MajorsScene';
import {EligibilityScene} from './campaign/scenes/EligibilityScene';
import {UrgencyScene} from './campaign/scenes/UrgencyScene';
import {WhatsAppScene} from './campaign/scenes/WhatsAppScene';
import {ModelBake} from './campaign/three/BakeCompositions';
import {CameraJourney} from './campaign/three/ModelArt';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="Diploma-China-Full" component={ChinaDiplomaAd} width={1080} height={1920} fps={30} durationInFrames={1350} defaultProps={{sound:true}}/>
      <Folder name="Editable-3D-Workshop">
        <Composition id="Diploma-Audio-Mix" component={CampaignAudio} width={1080} height={1920} fps={30} durationInFrames={1350}/>
        <Composition id="Model-Bake" component={ModelBake} width={1000} height={800} fps={30} durationInFrames={31} defaultProps={{kind:'camera' as const,shutterPass:false}}/>
        <Composition id="Camera-Journey-Bake" component={CameraJourney} width={1080} height={1920} fps={30} durationInFrames={116}/>
      </Folder>
      <Folder name="Diploma-Full-Scenes">
        <Composition id="Diploma-China" component={ChinaReveal} width={1080} height={1920} fps={30} durationInFrames={132}/>
        <Composition id="Diploma-Scholarship" component={ScholarshipScene} width={1080} height={1920} fps={30} durationInFrames={192}/>
        <Composition id="Diploma-Accommodation" component={AccommodationScene} width={1080} height={1920} fps={30} durationInFrames={132}/>
        <Composition id="Diploma-Learning" component={LearningScene} width={1080} height={1920} fps={30} durationInFrames={102}/>
        <Composition id="Diploma-Majors" component={MajorsScene} width={1080} height={1920} fps={30} durationInFrames={282}/>
        <Composition id="Diploma-Eligibility" component={EligibilityScene} width={1080} height={1920} fps={30} durationInFrames={102}/>
        <Composition id="Diploma-Urgency" component={UrgencyScene} width={1080} height={1920} fps={30} durationInFrames={72}/>
        <Composition id="Diploma-WhatsApp" component={WhatsAppScene} width={1080} height={1920} fps={30} durationInFrames={216}/>
      </Folder>
      <Composition id="Diploma-Motion-Prototype" component={MotionPrototype} width={1080} height={1920} fps={30} durationInFrames={210} defaultProps={{sound:true}}/>
      <Folder name="Diploma-Motion-Scenes">
        <Composition id="Diploma-Hook" component={HookScene} width={1080} height={1920} fps={30} durationInFrames={116} defaultProps={{style:{fontFamily:'Plus Jakarta Sans',color:'#081D3A'}}}/>
        <Composition id="Diploma-Skills" component={SkillsScene} width={1080} height={1920} fps={30} durationInFrames={94} defaultProps={{style:{fontFamily:'Plus Jakarta Sans',color:'#081D3A'}}}/>
      </Folder>
      <Folder name="Diploma-China-Styleframes">
        <Still id="Style-01-Hook" component={HookStyleFrame} width={1080} height={1920}/>
        <Still id="Style-02-China" component={ChinaStyleFrame} width={1080} height={1920}/>
        <Still id="Style-03-Scholarship" component={ScholarshipStyleFrame} width={1080} height={1920}/>
        <Still id="Style-04-Majors" component={MajorsStyleFrame} width={1080} height={1920}/>
        <Still id="Style-05-WhatsApp" component={WhatsAppStyleFrame} width={1080} height={1920}/>
      </Folder>
      <Composition
        id="StudyInChina"
        component={StudyInChina}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1920}
      />
      <Folder name="Scenes">
        <Composition
          id="Opening"
          component={Opening}
          durationInFrames={96}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{
            style: {
              backgroundColor: "#f6f1e7",
              fontFamily: "Manrope",
              color: "#18302c",
            },
          }}
        />
        <Composition
          id="Experience"
          component={Experience}
          durationInFrames={96}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{
            style: { backgroundColor: "#18302c", fontFamily: "Manrope" },
          }}
        />
        <Composition
          id="Finale"
          component={Finale}
          durationInFrames={108}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{
            style: { backgroundColor: "#d9352c", fontFamily: "Manrope" },
          }}
        />
      </Folder>
      <MyComposition />
    </>
  );
};
