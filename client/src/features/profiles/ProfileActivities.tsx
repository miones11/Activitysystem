import { useEffect, useState, type SyntheticEvent } from "react";
import { Box, Card, CardContent, CardMedia, Tab, Tabs, Typography } from "@mui/material";
import { format } from "date-fns";
import { Link, useParams } from "react-router";
import { useProfile } from "../../lib/hooks/useProfile";

const tabs = [
    { label: 'Future Events', filter: 'future' },
    { label: 'Past Events', filter: 'past' },
    { label: 'Hosting', filter: 'hosting' }
];

export default function ProfileActivities() {
    const [activeTab, setActiveTab] = useState(0);
    const { id } = useParams();
    const { userActivities, setFilter, loadingUserActivities } = useProfile(id);

    useEffect(() => {
        setFilter('future');
    }, [setFilter]);

    const handleTabChange = (_: SyntheticEvent, newValue: number) => {
        setActiveTab(newValue);
        setFilter(tabs[newValue].filter);
    };

    return (
        <Box>
            <Tabs value={activeTab} onChange={handleTabChange}>
                {tabs.map(tab => <Tab label={tab.label} key={tab.filter} />)}
            </Tabs>
            {!loadingUserActivities && userActivities?.length === 0 && (
                <Typography mt={2}>No activities to show</Typography>
            )}
            {loadingUserActivities && <Typography mt={2}>Loading activities...</Typography>}
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 2, mt: 2, maxHeight: 350, overflowY: 'auto' }}>
                {userActivities?.map(activity => (
                    <Link to={`/activities/${activity.id}`} key={activity.id} style={{ textDecoration: 'none' }}>
                        <Card elevation={3}>
                            <CardMedia
                                component="img"
                                height="100"
                                image={`/images/categoryImages/${activity.category}.jpg`}
                                alt={activity.title}
                                sx={{ objectFit: 'cover' }}
                            />
                            <CardContent>
                                <Typography variant="h6" textAlign="center" mb={1}>
                                    {activity.title}
                                </Typography>
                                <Typography variant="body2" textAlign="center">
                                    {format(new Date(activity.date), 'do LLL yyyy')}
                                    <br />
                                    {format(new Date(activity.date), 'h:mm a')}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </Box>
        </Box>
    );
}