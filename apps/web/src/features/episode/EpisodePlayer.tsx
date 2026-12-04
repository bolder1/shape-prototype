'use client';
// Runs an episode: title card → watch → check → play → finish the story → takeaways → rapid quiz → prize ladder → grade card.
import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { FilmSlateIcon, GameControllerIcon, LadderIcon, LightbulbIcon, LightningIcon, ListChecksIcon, MedalIcon, PlayCircleIcon, PlayIcon, TimerIcon, XIcon } from '@phosphor-icons/react/ssr';
import { EPISODE_MINUTES, type Episode } from '@shape/content/episode';
import { episodeExercise } from '@shape/content/review';
import { springs } from '@shape/ui';
import { cx } from '@/utils/cx';
import type { StepResult } from '../progress/store';
import { Nib } from './kit';
import { gradeEpisode, type Scored } from './scoring';
import { Coach } from './coach/Coach';
import type { Missed } from './coach/offline';
import { Check } from './stages/Check';
import dynamic from 'next/dynamic';
/** Shown for the moment it takes to fetch this lesson's code. */
const Loading = () => <div className="min-h-64 animate-pulse rounded-2xl bg-secondary" aria-busy="true" />;
import type { GameResult } from './games/DiamondSort';
const DiamondSort = dynamic(() => import('./games/DiamondSort').then(m => m.DiamondSort), { loading: Loading });
const SwipeSort = dynamic(() => import('./games/SwipeSort').then(m => m.SwipeSort), { loading: Loading });
const MythPop = dynamic(() => import('./games/MythPop').then(m => m.MythPop), { loading: Loading });
const RoleRoute = dynamic(() => import('./games/RoleRoute').then(m => m.RoleRoute), { loading: Loading });
const GestaltHunt = dynamic(() => import('./games/GestaltHunt').then(m => m.GestaltHunt), { loading: Loading });
const SquintTest = dynamic(() => import('./games/SquintTest').then(m => m.SquintTest), { loading: Loading });
const LawLab = dynamic(() => import('./games/LawLab').then(m => m.LawLab), { loading: Loading });
const ChunkLab = dynamic(() => import('./games/ChunkLab').then(m => m.ChunkLab), { loading: Loading });
const Flashlight = dynamic(() => import('./games/Flashlight').then(m => m.Flashlight), { loading: Loading });
const ScaleSort = dynamic(() => import('./games/ScaleSort').then(m => m.ScaleSort), { loading: Loading });
const QuestionForge = dynamic(() => import('./games/QuestionForge').then(m => m.QuestionForge), { loading: Loading });
const RedPen = dynamic(() => import('./games/RedPen').then(m => m.RedPen), { loading: Loading });
const JargonSwap = dynamic(() => import('./games/JargonSwap').then(m => m.JargonSwap), { loading: Loading });
const CrowdSort = dynamic(() => import('./games/CrowdSort').then(m => m.CrowdSort), { loading: Loading });
const PatternFit = dynamic(() => import('./games/PatternFit').then(m => m.PatternFit), { loading: Loading });
const TreeTest = dynamic(() => import('./games/TreeTest').then(m => m.TreeTest), { loading: Loading });
const SpacingFix = dynamic(() => import('./games/SpacingFix').then(m => m.SpacingFix), { loading: Loading });
const ColumnSpan = dynamic(() => import('./games/ColumnSpan').then(m => m.ColumnSpan), { loading: Loading });
const LineCut = dynamic(() => import('./games/LineCut').then(m => m.LineCut), { loading: Loading });
const AlignSnap = dynamic(() => import('./games/AlignSnap').then(m => m.AlignSnap), { loading: Loading });
const GlanceTest = dynamic(() => import('./games/GlanceTest').then(m => m.GlanceTest), { loading: Loading });
const ButtonForge = dynamic(() => import('./games/ButtonForge').then(m => m.ButtonForge), { loading: Loading });
const ErrorDoctor = dynamic(() => import('./games/ErrorDoctor').then(m => m.ErrorDoctor), { loading: Loading });
const EmptyMatch = dynamic(() => import('./games/EmptyMatch').then(m => m.EmptyMatch), { loading: Loading });
const RungSort = dynamic(() => import('./games/RungSort').then(m => m.RungSort), { loading: Loading });
const OstGrow = dynamic(() => import('./games/OstGrow').then(m => m.OstGrow), { loading: Loading });
const RiceDuel = dynamic(() => import('./games/RiceDuel').then(m => m.RiceDuel), { loading: Loading });
const ScriptBuilder = dynamic(() => import('./games/ScriptBuilder').then(m => m.ScriptBuilder), { loading: Loading });
const ChatProbe = dynamic(() => import('./games/ChatProbe').then(m => m.ChatProbe), { loading: Loading });
const JobForge = dynamic(() => import('./games/JobForge').then(m => m.JobForge), { loading: Loading });
const AskWatch = dynamic(() => import('./games/AskWatch').then(m => m.AskWatch), { loading: Loading });
const AnatomyPin = dynamic(() => import('./games/AnatomyPin').then(m => m.AnatomyPin), { loading: Loading });
const SizeIt = dynamic(() => import('./games/SizeIt').then(m => m.SizeIt), { loading: Loading });
const PairJudge = dynamic(() => import('./games/PairJudge').then(m => m.PairJudge), { loading: Loading });
const MeasureTune = dynamic(() => import('./games/MeasureTune').then(m => m.MeasureTune), { loading: Loading });
const HslDial = dynamic(() => import('./games/HslDial').then(m => m.HslDial), { loading: Loading });
const RampPick = dynamic(() => import('./games/RampPick').then(m => m.RampPick), { loading: Loading });
const TokenRoute = dynamic(() => import('./games/TokenRoute').then(m => m.TokenRoute), { loading: Loading });
const ContrastCheck = dynamic(() => import('./games/ContrastCheck').then(m => m.ContrastCheck), { loading: Loading });
const AtomStack = dynamic(() => import('./games/AtomStack').then(m => m.AtomStack), { loading: Loading });
const TokenSwap = dynamic(() => import('./games/TokenSwap').then(m => m.TokenSwap), { loading: Loading });
const DebtHunt = dynamic(() => import('./games/DebtHunt').then(m => m.DebtHunt), { loading: Loading });
const FidelityPick = dynamic(() => import('./games/FidelityPick').then(m => m.FidelityPick), { loading: Loading });
const ProtoScope = dynamic(() => import('./games/ProtoScope').then(m => m.ProtoScope), { loading: Loading });
const WireFlow = dynamic(() => import('./games/WireFlow').then(m => m.WireFlow), { loading: Loading });
const PersonaSpectrum = dynamic(() => import('./games/PersonaSpectrum').then(m => m.PersonaSpectrum), { loading: Loading });
const PourSort = dynamic(() => import('./games/PourSort').then(m => m.PourSort), { loading: Loading });
const CvdFix = dynamic(() => import('./games/CvdFix').then(m => m.CvdFix), { loading: Loading });
const TargetSpot = dynamic(() => import('./games/TargetSpot').then(m => m.TargetSpot), { loading: Loading });
const FunnelLeak = dynamic(() => import('./games/FunnelLeak').then(m => m.FunnelLeak), { loading: Loading });
const AhaPath = dynamic(() => import('./games/AhaPath').then(m => m.AhaPath), { loading: Loading });
const FoggFix = dynamic(() => import('./games/FoggFix').then(m => m.FoggFix), { loading: Loading });
const DarkSpot = dynamic(() => import('./games/DarkSpot').then(m => m.DarkSpot), { loading: Loading });
const BrandLayer = dynamic(() => import('./games/BrandLayer').then(m => m.BrandLayer), { loading: Loading });
const VoiceFit = dynamic(() => import('./games/VoiceFit').then(m => m.VoiceFit), { loading: Loading });
const MoodBuild = dynamic(() => import('./games/MoodBuild').then(m => m.MoodBuild), { loading: Loading });
const ModelMatch = dynamic(() => import('./games/ModelMatch').then(m => m.ModelMatch), { loading: Loading });
const UnitCalc = dynamic(() => import('./games/UnitCalc').then(m => m.UnitCalc), { loading: Loading });
const BuyerRole = dynamic(() => import('./games/BuyerRole').then(m => m.BuyerRole), { loading: Loading });
const TagMatch = dynamic(() => import('./games/TagMatch').then(m => m.TagMatch), { loading: Loading });
const FlexTune = dynamic(() => import('./games/FlexTune').then(m => m.FlexTune), { loading: Loading });
const FeFlow = dynamic(() => import('./games/FeFlow').then(m => m.FeFlow), { loading: Loading });
const CaseOrder = dynamic(() => import('./games/CaseOrder').then(m => m.CaseOrder), { loading: Loading });
const PortfolioCrit = dynamic(() => import('./games/PortfolioCrit').then(m => m.PortfolioCrit), { loading: Loading });
const WhiteboardStep = dynamic(() => import('./games/WhiteboardStep').then(m => m.WhiteboardStep), { loading: Loading });
const EdgeBranch = dynamic(() => import('./games/EdgeBranch').then(m => m.EdgeBranch), { loading: Loading });
const StepTrim = dynamic(() => import('./games/StepTrim').then(m => m.StepTrim), { loading: Loading });
const StatePick = dynamic(() => import('./games/StatePick').then(m => m.StatePick), { loading: Loading });
const TasteFilter = dynamic(() => import('./games/TasteFilter').then(m => m.TasteFilter), { loading: Loading });
const FrameFeedback = dynamic(() => import('./games/FrameFeedback').then(m => m.FrameFeedback), { loading: Loading });
const CalmReply = dynamic(() => import('./games/CalmReply').then(m => m.CalmReply), { loading: Loading });
const AffinityWall = dynamic(() => import('./games/AffinityWall').then(m => m.AffinityWall), { loading: Loading });
const InsightSharpen = dynamic(() => import('./games/InsightSharpen').then(m => m.InsightSharpen), { loading: Loading });
const ToolFit = dynamic(() => import('./games/ToolFit').then(m => m.ToolFit), { loading: Loading });
const JourneyPlot = dynamic(() => import('./games/JourneyPlot').then(m => m.JourneyPlot), { loading: Loading });
const TaskFix = dynamic(() => import('./games/TaskFix').then(m => m.TaskFix), { loading: Loading });
const MethodPick = dynamic(() => import('./games/MethodPick').then(m => m.MethodPick), { loading: Loading });
const SeverityRate = dynamic(() => import('./games/SeverityRate').then(m => m.SeverityRate), { loading: Loading });
const HeuristicSweep = dynamic(() => import('./games/HeuristicSweep').then(m => m.HeuristicSweep), { loading: Loading });
const FidelityTidy = dynamic(() => import('./games/FidelityTidy').then(m => m.FidelityTidy), { loading: Loading });
const GridPlace = dynamic(() => import('./games/GridPlace').then(m => m.GridPlace), { loading: Loading });
const PatternStamp = dynamic(() => import('./games/PatternStamp').then(m => m.PatternStamp), { loading: Loading });
const FormTriage = dynamic(() => import('./games/FormTriage').then(m => m.FormTriage), { loading: Loading });
const WaitFeedback = dynamic(() => import('./games/WaitFeedback').then(m => m.WaitFeedback), { loading: Loading });
const PortPhone = dynamic(() => import('./games/PortPhone').then(m => m.PortPhone), { loading: Loading });
const GestureMap = dynamic(() => import('./games/GestureMap').then(m => m.GestureMap), { loading: Loading });
const StateSheet = dynamic(() => import('./games/StateSheet').then(m => m.StateSheet), { loading: Loading });
const IconOdd = dynamic(() => import('./games/IconOdd').then(m => m.IconOdd), { loading: Loading });
const ImageBudget = dynamic(() => import('./games/ImageBudget').then(m => m.ImageBudget), { loading: Loading });
const TableBuild = dynamic(() => import('./games/TableBuild').then(m => m.TableBuild), { loading: Loading });
const TierEdit = dynamic(() => import('./games/TierEdit').then(m => m.TierEdit), { loading: Loading });
const ModeTune = dynamic(() => import('./games/ModeTune').then(m => m.ModeTune), { loading: Loading });
const TokenRename = dynamic(() => import('./games/TokenRename').then(m => m.TokenRename), { loading: Loading });
const ApiBuild = dynamic(() => import('./games/ApiBuild').then(m => m.ApiBuild), { loading: Loading });
const PropType = dynamic(() => import('./games/PropType').then(m => m.PropType), { loading: Loading });
const DocRewrite = dynamic(() => import('./games/DocRewrite').then(m => m.DocRewrite), { loading: Loading });
const EaseTune = dynamic(() => import('./games/EaseTune').then(m => m.EaseTune), { loading: Loading });
const DurationTune = dynamic(() => import('./games/DurationTune').then(m => m.DurationTune), { loading: Loading });
const MotionPurpose = dynamic(() => import('./games/MotionPurpose').then(m => m.MotionPurpose), { loading: Loading });
const MotionAudit = dynamic(() => import('./games/MotionAudit').then(m => m.MotionAudit), { loading: Loading });
const MicroBuild = dynamic(() => import('./games/MicroBuild').then(m => m.MicroBuild), { loading: Loading });
const DelightJudge = dynamic(() => import('./games/DelightJudge').then(m => m.DelightJudge), { loading: Loading });
const ToneDial = dynamic(() => import('./games/ToneDial').then(m => m.ToneDial), { loading: Loading });
const QuestionFlow = dynamic(() => import('./games/QuestionFlow').then(m => m.QuestionFlow), { loading: Loading });
const LocSpot = dynamic(() => import('./games/LocSpot').then(m => m.LocSpot), { loading: Loading });
const FocusPath = dynamic(() => import('./games/FocusPath').then(m => m.FocusPath), { loading: Loading });
const SrListen = dynamic(() => import('./games/SrListen').then(m => m.SrListen), { loading: Loading });
const FormTab = dynamic(() => import('./games/FormTab').then(m => m.FormTab), { loading: Loading });
const LoadLift = dynamic(() => import('./games/LoadLift').then(m => m.LoadLift), { loading: Loading });
const VisionPostcard = dynamic(() => import('./games/VisionPostcard').then(m => m.VisionPostcard), { loading: Loading });
const HorizonBoard = dynamic(() => import('./games/HorizonBoard').then(m => m.HorizonBoard), { loading: Loading });
const RivalMap = dynamic(() => import('./games/RivalMap').then(m => m.RivalMap), { loading: Loading });
const MetricFlow = dynamic(() => import('./games/MetricFlow').then(m => m.MetricFlow), { loading: Loading });
const HeartGrid = dynamic(() => import('./games/HeartGrid').then(m => m.HeartGrid), { loading: Loading });
const CohortRead = dynamic(() => import('./games/CohortRead').then(m => m.CohortRead), { loading: Loading });
const EventWire = dynamic(() => import('./games/EventWire').then(m => m.EventWire), { loading: Loading });
const CueTimeline = dynamic(() => import('./games/CueTimeline').then(m => m.CueTimeline), { loading: Loading });
const EmptyBuild = dynamic(() => import('./games/EmptyBuild').then(m => m.EmptyBuild), { loading: Loading });
const PaywallTiming = dynamic(() => import('./games/PaywallTiming').then(m => m.PaywallTiming), { loading: Loading });
const HypoFix = dynamic(() => import('./games/HypoFix').then(m => m.HypoFix), { loading: Loading });
const SampleDial = dynamic(() => import('./games/SampleDial').then(m => m.SampleDial), { loading: Loading });
const ResultRead = dynamic(() => import('./games/ResultRead').then(m => m.ResultRead), { loading: Loading });
const LogoStress = dynamic(() => import('./games/LogoStress').then(m => m.LogoStress), { loading: Loading });
const KitPick = dynamic(() => import('./games/KitPick').then(m => m.KitPick), { loading: Loading });
const GuideBuild = dynamic(() => import('./games/GuideBuild').then(m => m.GuideBuild), { loading: Loading });
const PageStack = dynamic(() => import('./games/PageStack').then(m => m.PageStack), { loading: Loading });
const CopySwap = dynamic(() => import('./games/CopySwap').then(m => m.CopySwap), { loading: Loading });
const AssetFit = dynamic(() => import('./games/AssetFit').then(m => m.AssetFit), { loading: Loading });
const SerpSpot = dynamic(() => import('./games/SerpSpot').then(m => m.SerpSpot), { loading: Loading });
const StoryStrip = dynamic(() => import('./games/StoryStrip').then(m => m.StoryStrip), { loading: Loading });
const ObjectionReply = dynamic(() => import('./games/ObjectionReply').then(m => m.ObjectionReply), { loading: Loading });
const SummaryBuild = dynamic(() => import('./games/SummaryBuild').then(m => m.SummaryBuild), { loading: Loading });
const DemoBuild = dynamic(() => import('./games/DemoBuild').then(m => m.DemoBuild), { loading: Loading });
const PlanPick = dynamic(() => import('./games/PlanPick').then(m => m.PlanPick), { loading: Loading });
const SignalRoute = dynamic(() => import('./games/SignalRoute').then(m => m.SignalRoute), { loading: Loading });
const SpecWrite = dynamic(() => import('./games/SpecWrite').then(m => m.SpecWrite), { loading: Loading });
const QaPass = dynamic(() => import('./games/QaPass').then(m => m.QaPass), { loading: Loading });
const TokenTrace = dynamic(() => import('./games/TokenTrace').then(m => m.TokenTrace), { loading: Loading });
const AiDelegate = dynamic(() => import('./games/AiDelegate').then(m => m.AiDelegate), { loading: Loading });
const GuessFlag = dynamic(() => import('./games/GuessFlag').then(m => m.GuessFlag), { loading: Loading });
const EvalFix = dynamic(() => import('./games/EvalFix').then(m => m.EvalFix), { loading: Loading });
const CeremonyRoute = dynamic(() => import('./games/CeremonyRoute').then(m => m.CeremonyRoute), { loading: Loading });
const RoomRead = dynamic(() => import('./games/RoomRead').then(m => m.RoomRead), { loading: Loading });
const SprintFit = dynamic(() => import('./games/SprintFit').then(m => m.SprintFit), { loading: Loading });
const MatrixRead = dynamic(() => import('./games/MatrixRead').then(m => m.MatrixRead), { loading: Loading });
const PrincipleTest = dynamic(() => import('./games/PrincipleTest').then(m => m.PrincipleTest), { loading: Loading });
const RuleCall = dynamic(() => import('./games/RuleCall').then(m => m.RuleCall), { loading: Loading });
const SurveySpot = dynamic(() => import('./games/SurveySpot').then(m => m.SurveySpot), { loading: Loading });
const GapRead = dynamic(() => import('./games/GapRead').then(m => m.GapRead), { loading: Loading });
const SignalGate = dynamic(() => import('./games/SignalGate').then(m => m.SignalGate), { loading: Loading });
const SourceTriangle = dynamic(() => import('./games/SourceTriangle').then(m => m.SourceTriangle), { loading: Loading });
const RoadmapSlot = dynamic(() => import('./games/RoadmapSlot').then(m => m.RoadmapSlot), { loading: Loading });
const AtomBuild = dynamic(() => import('./games/AtomBuild').then(m => m.AtomBuild), { loading: Loading });
const PlanCritique = dynamic(() => import('./games/PlanCritique').then(m => m.PlanCritique), { loading: Loading });
const BlueprintBuild = dynamic(() => import('./games/BlueprintBuild').then(m => m.BlueprintBuild), { loading: Loading });
const RoleSwim = dynamic(() => import('./games/RoleSwim').then(m => m.RoleSwim), { loading: Loading });
const ScaleDial = dynamic(() => import('./games/ScaleDial').then(m => m.ScaleDial), { loading: Loading });
const OpticalNudge = dynamic(() => import('./games/OpticalNudge').then(m => m.OpticalNudge), { loading: Loading });
const ElevationLift = dynamic(() => import('./games/ElevationLift').then(m => m.ElevationLift), { loading: Loading });
const DetailLoupe = dynamic(() => import('./games/DetailLoupe').then(m => m.DetailLoupe), { loading: Loading });
const ChartPick = dynamic(() => import('./games/ChartPick').then(m => m.ChartPick), { loading: Loading });
const PaletteTune = dynamic(() => import('./games/PaletteTune').then(m => m.PaletteTune), { loading: Loading });
const DashCritique = dynamic(() => import('./games/DashCritique').then(m => m.DashCritique), { loading: Loading });
const ContributionRoute = dynamic(() => import('./games/ContributionRoute').then(m => m.ContributionRoute), { loading: Loading });
const ReleasePlan = dynamic(() => import('./games/ReleasePlan').then(m => m.ReleasePlan), { loading: Loading });
const AdoptionRead = dynamic(() => import('./games/AdoptionRead').then(m => m.AdoptionRead), { loading: Loading });
const BrandTune = dynamic(() => import('./games/BrandTune').then(m => m.BrandTune), { loading: Loading });
const ParitySort = dynamic(() => import('./games/ParitySort').then(m => m.ParitySort), { loading: Loading });
const SyncFlow = dynamic(() => import('./games/SyncFlow').then(m => m.SyncFlow), { loading: Loading });
const LogicWire = dynamic(() => import('./games/LogicWire').then(m => m.LogicWire), { loading: Loading });
const ProtoFit = dynamic(() => import('./games/ProtoFit').then(m => m.ProtoFit), { loading: Loading });
const OutputPlan = dynamic(() => import('./games/OutputPlan').then(m => m.OutputPlan), { loading: Loading });
const ModelBuild = dynamic(() => import('./games/ModelBuild').then(m => m.ModelBuild), { loading: Loading });
const RotAudit = dynamic(() => import('./games/RotAudit').then(m => m.RotAudit), { loading: Loading });
const AnswerCrit = dynamic(() => import('./games/AnswerCrit').then(m => m.AnswerCrit), { loading: Loading });
const StudyFix = dynamic(() => import('./games/StudyFix').then(m => m.StudyFix), { loading: Loading });
const PersonaCrit = dynamic(() => import('./games/PersonaCrit').then(m => m.PersonaCrit), { loading: Loading });
const ProgramRoad = dynamic(() => import('./games/ProgramRoad').then(m => m.ProgramRoad), { loading: Loading });
const MoatCrit = dynamic(() => import('./games/MoatCrit').then(m => m.MoatCrit), { loading: Loading });
const BetBook = dynamic(() => import('./games/BetBook').then(m => m.BetBook), { loading: Loading });
const LayerPick = dynamic(() => import('./games/LayerPick').then(m => m.LayerPick), { loading: Loading });
const HabitZone = dynamic(() => import('./games/HabitZone').then(m => m.HabitZone), { loading: Loading });
const NudgeCrit = dynamic(() => import('./games/NudgeCrit').then(m => m.NudgeCrit), { loading: Loading });
const RewardPick = dynamic(() => import('./games/RewardPick').then(m => m.RewardPick), { loading: Loading });
const ReferralMath = dynamic(() => import('./games/ReferralMath').then(m => m.ReferralMath), { loading: Loading });
const ArcMap = dynamic(() => import('./games/ArcMap').then(m => m.ArcMap), { loading: Loading });
const FamilySort = dynamic(() => import('./games/FamilySort').then(m => m.FamilySort), { loading: Loading });
const SearchShare = dynamic(() => import('./games/SearchShare').then(m => m.SearchShare), { loading: Loading });
const ValueSize = dynamic(() => import('./games/ValueSize').then(m => m.ValueSize), { loading: Loading });
const CaseEdit = dynamic(() => import('./games/CaseEdit').then(m => m.CaseEdit), { loading: Loading });
const EngageSort = dynamic(() => import('./games/EngageSort').then(m => m.EngageSort), { loading: Loading });
const DataHome = dynamic(() => import('./games/DataHome').then(m => m.DataHome), { loading: Loading });
const AnimFix = dynamic(() => import('./games/AnimFix').then(m => m.AnimFix), { loading: Loading });
const AgentReview = dynamic(() => import('./games/AgentReview').then(m => m.AgentReview), { loading: Loading });
const LevelCall = dynamic(() => import('./games/LevelCall').then(m => m.LevelCall), { loading: Loading });
const StylePick = dynamic(() => import('./games/StylePick').then(m => m.StylePick), { loading: Loading });
const RitualCrit = dynamic(() => import('./games/RitualCrit').then(m => m.RitualCrit), { loading: Loading });
const FlowFix = dynamic(() => import('./games/FlowFix').then(m => m.FlowFix), { loading: Loading });
const HealthRead = dynamic(() => import('./games/HealthRead').then(m => m.HealthRead), { loading: Loading });
const OrgShape = dynamic(() => import('./games/OrgShape').then(m => m.OrgShape), { loading: Loading });
import { GradeCard } from './stages/GradeCard';
import { Ladder } from './stages/Ladder';
import { Quiz } from './stages/Quiz';
import { Takeaways } from './stages/Takeaways';
import { Watch } from './stages/Watch';
import { play } from '@/lib/sound';
import { logEvent } from '../progress/events';
import { SoundToggle } from '@/components/SoundToggle';

const STAGES = [
  { key: 'watch', label: 'Watch', icon: PlayCircleIcon },
  { key: 'check', label: 'Quick check', icon: ListChecksIcon },
  { key: 'play', label: 'Play', icon: GameControllerIcon },
  { key: 'story', label: 'Your call', icon: FilmSlateIcon },
  { key: 'takeaways', label: 'Takeaways', icon: LightbulbIcon },
  { key: 'quiz', label: 'Rapid quiz', icon: TimerIcon },
  { key: 'ladder', label: 'Prize ladder', icon: LadderIcon },
  { key: 'grade', label: 'Grade card', icon: MedalIcon },
] as const;
type StageKey = (typeof STAGES)[number]['key'];

/** One mini-game per episode, chosen by the episode's `game.id`. */
const GAMES: Record<Episode['game']['id'], React.ComponentType<{ game: Episode['game']; onDone: (r: GameResult[]) => void }>> = {
  'diamond-sort': DiamondSort,
  'swipe-sort': SwipeSort,
  'myth-pop': MythPop,
  'role-route': RoleRoute,
  'gestalt-hunt': GestaltHunt,
  'squint-test': SquintTest,
  'law-lab': LawLab,
  'chunk-lab': ChunkLab,
  flashlight: Flashlight,
  'scale-sort': ScaleSort,
  'question-forge': QuestionForge,
  'red-pen': RedPen,
  'jargon-swap': JargonSwap,
  'crowd-sort': CrowdSort,
  'pattern-fit': PatternFit,
  'tree-test': TreeTest,
  'spacing-fix': SpacingFix,
  'column-span': ColumnSpan,
  'line-cut': LineCut,
  'align-snap': AlignSnap,
  'glance-test': GlanceTest,
  'button-forge': ButtonForge,
  'error-doctor': ErrorDoctor,
  'empty-match': EmptyMatch,
  'rung-sort': RungSort,
  'ost-grow': OstGrow,
  'rice-duel': RiceDuel,
  'script-builder': ScriptBuilder,
  'chat-probe': ChatProbe,
  'job-forge': JobForge,
  'ask-watch': AskWatch,
  'anatomy-pin': AnatomyPin,
  'size-it': SizeIt,
  'pair-judge': PairJudge,
  'measure-tune': MeasureTune,
  'hsl-dial': HslDial,
  'ramp-pick': RampPick,
  'token-route': TokenRoute,
  'contrast-check': ContrastCheck,
  'atom-stack': AtomStack,
  'token-swap': TokenSwap,
  'debt-hunt': DebtHunt,
  'fidelity-pick': FidelityPick,
  'proto-scope': ProtoScope,
  'wire-flow': WireFlow,
  'persona-spectrum': PersonaSpectrum,
  'pour-sort': PourSort,
  'cvd-fix': CvdFix,
  'target-spot': TargetSpot,
  'funnel-leak': FunnelLeak,
  'aha-path': AhaPath,
  'fogg-fix': FoggFix,
  'dark-spot': DarkSpot,
  'brand-layer': BrandLayer,
  'voice-fit': VoiceFit,
  'mood-build': MoodBuild,
  'model-match': ModelMatch,
  'unit-calc': UnitCalc,
  'buyer-role': BuyerRole,
  'tag-match': TagMatch,
  'flex-tune': FlexTune,
  'fe-flow': FeFlow,
  'case-order': CaseOrder,
  'portfolio-crit': PortfolioCrit,
  'whiteboard-step': WhiteboardStep,
  'edge-branch': EdgeBranch,
  'step-trim': StepTrim,
  'state-pick': StatePick,
  'taste-filter': TasteFilter,
  'frame-feedback': FrameFeedback,
  'calm-reply': CalmReply,
  'affinity-wall': AffinityWall,
  'insight-sharpen': InsightSharpen,
  'tool-fit': ToolFit,
  'journey-plot': JourneyPlot,
  'task-fix': TaskFix,
  'method-pick': MethodPick,
  'severity-rate': SeverityRate,
  'heuristic-sweep': HeuristicSweep,
  'fidelity-tidy': FidelityTidy,
  'grid-place': GridPlace,
  'pattern-stamp': PatternStamp,
  'form-triage': FormTriage,
  'wait-feedback': WaitFeedback,
  'port-phone': PortPhone,
  'gesture-map': GestureMap,
  'state-sheet': StateSheet,
  'icon-odd': IconOdd,
  'image-budget': ImageBudget,
  'table-build': TableBuild,
  'tier-edit': TierEdit,
  'mode-tune': ModeTune,
  'token-rename': TokenRename,
  'api-build': ApiBuild,
  'prop-type': PropType,
  'doc-rewrite': DocRewrite,
  'ease-tune': EaseTune,
  'duration-tune': DurationTune,
  'motion-purpose': MotionPurpose,
  'motion-audit': MotionAudit,
  'micro-build': MicroBuild,
  'delight-judge': DelightJudge,
  'tone-dial': ToneDial,
  'question-flow': QuestionFlow,
  'loc-spot': LocSpot,
  'focus-path': FocusPath,
  'sr-listen': SrListen,
  'form-tab': FormTab,
  'load-lift': LoadLift,
  'vision-postcard': VisionPostcard,
  'horizon-board': HorizonBoard,
  'rival-map': RivalMap,
  'metric-flow': MetricFlow,
  'heart-grid': HeartGrid,
  'cohort-read': CohortRead,
  'event-wire': EventWire,
  'cue-timeline': CueTimeline,
  'empty-build': EmptyBuild,
  'paywall-timing': PaywallTiming,
  'hypo-fix': HypoFix,
  'sample-dial': SampleDial,
  'result-read': ResultRead,
  'logo-stress': LogoStress,
  'kit-pick': KitPick,
  'guide-build': GuideBuild,
  'page-stack': PageStack,
  'copy-swap': CopySwap,
  'asset-fit': AssetFit,
  'serp-spot': SerpSpot,
  'story-strip': StoryStrip,
  'objection-reply': ObjectionReply,
  'summary-build': SummaryBuild,
  'demo-build': DemoBuild,
  'plan-pick': PlanPick,
  'signal-route': SignalRoute,
  'spec-write': SpecWrite,
  'qa-pass': QaPass,
  'token-trace': TokenTrace,
  'ai-delegate': AiDelegate,
  'guess-flag': GuessFlag,
  'eval-fix': EvalFix,
  'ceremony-route': CeremonyRoute,
  'room-read': RoomRead,
  'sprint-fit': SprintFit,
  'matrix-read': MatrixRead,
  'principle-test': PrincipleTest,
  'rule-call': RuleCall,
  'survey-spot': SurveySpot,
  'gap-read': GapRead,
  'signal-gate': SignalGate,
  'source-triangle': SourceTriangle,
  'roadmap-slot': RoadmapSlot,
  'atom-build': AtomBuild,
  'plan-critique': PlanCritique,
  'blueprint-build': BlueprintBuild,
  'role-swim': RoleSwim,
  'scale-dial': ScaleDial,
  'optical-nudge': OpticalNudge,
  'elevation-lift': ElevationLift,
  'detail-loupe': DetailLoupe,
  'chart-pick': ChartPick,
  'palette-tune': PaletteTune,
  'dash-critique': DashCritique,
  'contribution-route': ContributionRoute,
  'release-plan': ReleasePlan,
  'adoption-read': AdoptionRead,
  'brand-tune': BrandTune,
  'parity-sort': ParitySort,
  'sync-flow': SyncFlow,
  'logic-wire': LogicWire,
  'proto-fit': ProtoFit,
  'output-plan': OutputPlan,
  'model-build': ModelBuild,
  'rot-audit': RotAudit,
  'answer-crit': AnswerCrit,
  'study-fix': StudyFix,
  'persona-crit': PersonaCrit,
  'program-road': ProgramRoad,
  'moat-crit': MoatCrit,
  'bet-book': BetBook,
  'layer-pick': LayerPick,
  'habit-zone': HabitZone,
  'nudge-crit': NudgeCrit,
  'reward-pick': RewardPick,
  'referral-math': ReferralMath,
  'arc-map': ArcMap,
  'family-sort': FamilySort,
  'search-share': SearchShare,
  'value-size': ValueSize,
  'case-edit': CaseEdit,
  'engage-sort': EngageSort,
  'data-home': DataHome,
  'anim-fix': AnimFix,
  'agent-review': AgentReview,
  'level-call': LevelCall,
  'style-pick': StylePick,
  'ritual-crit': RitualCrit,
  'flow-fix': FlowFix,
  'health-read': HealthRead,
  'org-shape': OrgShape,
};

interface Props {
  episode: Episode;
  title: string;
  /** e.g. "What design actually is · Lesson 2 of 4" */
  eyebrow: string;
  name: string;
  exitHref: string;
  next?: { href: string; label: string };
  /** Saves progress (results go to the review deck); returns what to celebrate. */
  onComplete: (results: StepResult[], xp: number) => { xp: number; streak: number; newDay: boolean };
}

export function EpisodePlayer({ episode, title, eyebrow, name, exitHref, next, onComplete }: Props) {
  const [run, setRun] = useState(0);   // bump to replay from the top
  return <Run key={run} {...{ episode, title, eyebrow, name, exitHref, next, onComplete }} onReplay={() => setRun(r => r + 1)} />;
}

function Run({ episode, title, eyebrow, name, exitHref, next, onComplete, onReplay }: Props & { onReplay: () => void }) {
  const [stage, setStage] = useState<StageKey | 'intro'>('intro');
  const [scored, setScored] = useState<Scored[]>([]);
  const [saved, setSaved] = useState<{ xp: number; streak: number; newDay: boolean } | null>(null);
  const index = STAGES.findIndex(s => s.key === stage);
  // The most recent miss, resolved from our own content, so Nib can explain it.
  const missed = (() => {
    const last = [...scored].reverse().find(s => !s.correct && !s.unseen);
    const ex = last && episodeExercise(episode, `${last.stage}.${last.id}`);
    if (!ex || ex.type !== 'pick') return undefined;
    return { prompt: ex.prompt, answer: ex.options.find(o => o.id === ex.correct)?.label ?? '', explanation: ex.explanation } satisfies Missed;
  })();
  const Game = GAMES[episode.game.id];
  const add = (items: Scored[]) => setScored(s => [...s, ...items]);
  const go = (k: StageKey) => { play('whoosh'); setStage(k); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  const finish = (ladderItems: Scored[]) => {
    const all = [...scored, ...ladderItems];
    setScored(all);
    const result = gradeEpisode(all);
    // Everything answered goes to the review deck; misses come back tomorrow.
    const results: StepResult[] = all.filter(i => !i.unseen).map(i => ({ exerciseKey: `${episode.lessonId}:${i.stage}.${i.id}`, firstTry: i.correct, attempts: 1 }));
    setSaved(onComplete(results, result.xp));
    logEvent('grade', episode.lessonId, { grade: result.grade, percent: result.percent, right: result.right, total: result.total });
    go('grade');
  };

  if (stage === 'intro') return <TitleCard episode={episode} title={title} eyebrow={eyebrow} exitHref={exitHref} onStart={() => go('watch')} />;

  return (
    <div className="min-h-dvh bg-primary">
      <header className="sticky top-0 z-20 border-b border-secondary bg-primary/90 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center gap-1.5 px-3 py-2.5 sm:gap-3 sm:px-4">
          <Link href={exitHref} aria-label="Leave episode" className="grid size-9 shrink-0 place-items-center rounded-lg text-fg-quaternary hover:bg-primary_hover"><XIcon className="size-5" /></Link>
          <ol className="flex min-w-0 flex-1 items-center justify-between gap-0.5 sm:gap-1" aria-label="Episode stages">
            {STAGES.map((s, i) => {
              const done = i < index, current = i === index;
              return (
                <li key={s.key} className="flex items-center gap-1 sm:flex-1">
                  <motion.span animate={{ scale: current ? 1.15 : 1 }} transition={springs.pop} title={s.label} aria-current={current ? 'step' : undefined}
                    className={cx('grid size-7 shrink-0 place-items-center rounded-full transition-colors sm:size-8',
                      done ? 'bg-mint-600 text-white' : current ? 'bg-brand-solid text-white ring-4 ring-brand-solid/20' : 'bg-secondary text-quaternary')}>
                    <s.icon className="size-4" weight={done || current ? 'fill' : 'regular'} /><span className="sr-only">{s.label}{done ? ' (done)' : ''}</span>
                  </motion.span>
                  {i < STAGES.length - 1 && <span className={cx('hidden h-0.5 flex-1 rounded-full sm:block', done ? 'bg-mint-600' : 'bg-secondary')} />}
                </li>
              );
            })}
          </ol>
          <SoundToggle />
        </div>
      </header>

      <Coach episode={episode} stage={stage} missed={missed} />
      <main className="mx-auto w-full max-w-3xl px-4 pt-6 pb-24 md:pt-8">
          <motion.div key={stage} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}>
            {stage === 'watch' && <Watch episode={episode} mode="watch" onDone={() => go('check')} />}
            {stage === 'check' && <Check questions={episode.check} onDone={r => { add(r.map(x => ({ stage: 'check', ...x }))); go('play'); }} />}
            {stage === 'play' && <Game game={episode.game} onDone={r => { add(r.map(x => ({ stage: 'game', ...x }))); go('story'); }} />}
            {stage === 'story' && <Watch episode={episode} mode="gap" onDone={c => { add([{ stage: 'gap', id: episode.gap.id, correct: !!c }]); go('takeaways'); }} />}
            {stage === 'takeaways' && <Takeaways items={episode.takeaways} onDone={() => go('quiz')} />}
            {stage === 'quiz' && <Quiz quiz={episode.quiz} onDone={r => { add(r.map(x => ({ stage: 'quiz', id: x.id, correct: x.correct }))); go('ladder'); }} />}
            {stage === 'ladder' && <Ladder questions={episode.ladder} onDone={r => finish(episode.ladder.map(q => {
              const a = r.answered.find(x => x.id === q.id);
              return { stage: 'ladder', id: q.id, correct: !!a?.correct, unseen: !a };
            }))} />}
            {stage === 'grade' && saved && (
              <GradeCard lessonId={episode.lessonId} result={gradeEpisode(scored)} title={title} episode={eyebrow} name={name} xp={saved.xp} streak={saved.streak} newDay={saved.newDay}
                next={next} onReplay={onReplay} exitHref={exitHref} />
            )}
          </motion.div>
      </main>
    </div>
  );
}

/** The episode's opening: what it is, how long, and the eight stages ahead. */
function TitleCard({ episode, title, eyebrow, exitHref, onStart }: { episode: Episode; title: string; eyebrow: string; exitHref: string; onStart: () => void }) {
  return (
    <main className="relative flex min-h-dvh flex-col overflow-hidden bg-brand-950 text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(50% 45% at 50% 30%, rgba(43,192,138,0.25), transparent 70%), radial-gradient(35% 35% at 15% 85%, rgba(59,111,245,0.3), transparent 70%), radial-gradient(35% 35% at 85% 85%, rgba(217,70,122,0.25), transparent 70%)' }} />
      <div className="relative flex items-center px-4 py-3">
        <Link href={exitHref} aria-label="Leave episode" className="grid size-9 place-items-center rounded-lg text-white/60 hover:bg-white/10"><XIcon className="size-5" /></Link>
      </div>
      <div className="relative mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center gap-6 px-4 pb-16 text-center">
        <motion.div initial={{ scale: 0.4, opacity: 0, rotate: -20 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={springs.pop}><Nib mood="cheer" size={96} /></motion.div>
        <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ ...springs.gentle, delay: 0.15 }} className="text-sm font-semibold tracking-wide text-mint-300 uppercase">{eyebrow}</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ ...springs.gentle, delay: 0.25 }} className="text-display-md font-bold md:text-display-lg">{title}</motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="max-w-lg text-lg text-white/75">{episode.hook}</motion.p>
        <ol className="flex flex-wrap justify-center gap-2" aria-label="What’s in this episode">
          {STAGES.map((s, i) => (
            <motion.li key={s.key} initial={{ opacity: 0, y: 10, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ ...springs.pop, delay: 0.5 + i * 0.06 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-sm font-semibold ring-1 ring-white/15">
              <s.icon className="size-4 text-mint-300" weight="fill" />{s.label}
            </motion.li>
          ))}
        </ol>
        <motion.button type="button" onClick={onStart} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ ...springs.pop, delay: 1.1 }}
          whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
          className="mt-2 inline-flex items-center gap-2 rounded-2xl bg-mint-500 px-8 py-4 text-lg font-bold text-brand-950 shadow-lg shadow-mint-500/30">
          <PlayIcon className="size-5" weight="fill" />Start episode
        </motion.button>
        <p className="inline-flex items-center gap-1.5 text-sm text-white/60"><LightningIcon className="size-4" weight="fill" />About {EPISODE_MINUTES} minutes · up to 80 XP</p>
      </div>
    </main>
  );
}
